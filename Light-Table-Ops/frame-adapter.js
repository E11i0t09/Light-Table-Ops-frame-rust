/* frame-adapter.js · © 2026 E11iot · CC BY-NC-ND 4.0
   Runs a Lively web wallpaper inside frame-rust (Wallpaper Engine web API). Load before all other scripts. */
(function () {
  "use strict";
  const META = window.__FRAME_META || {};
  window.__FRAME = true;

  /* ---------- 1. Settings: project.json properties -> livelyPropertyListener(name, value) ---------- */
  const toHex = v => {
    const s = String(v).trim();
    if (s[0] === "#") return s.slice(0, 7);
    const p = s.split(/\s+/).map(Number);
    return p.length < 3 || p.some(isNaN) ? null
      : "#" + p.slice(0, 3).map(c => Math.round(Math.max(0, Math.min(1, c)) * 255).toString(16).padStart(2, "0")).join("");
  };
  const convert = (m, v) => {
    if (m.type === "slider") {            // frame-rust picks its own slider step: snap to ours
      let n = +v; if (isNaN(n)) return null;
      n = Math.max(m.min, Math.min(m.max, m.min + Math.round((n - m.min) / m.step) * m.step));
      return +n.toFixed(4);
    }
    if (m.type === "dropdown") return +v;
    if (m.type === "checkbox") return v === true || v === "true";
    if (m.type === "color") return toHex(v);
    return String(v == null ? "" : v);
  };
  window.wallpaperPropertyListener = {
    applyUserProperties(props) {
      const f = window.livelyPropertyListener;
      if (typeof f !== "function") return;
      for (const k of Object.keys(META)) {
        if (!props[k]) continue;
        const v = convert(META[k], props[k].value);
        if (v !== null) try { f(k, v); } catch (e) { console.error("[frame-adapter]", k, e); }
      }
      if (typeof window.__frameApplied === "function") window.__frameApplied();
    }
  };

  /* ---------- 2. Audio: 64 left + 64 right -> one 64-band spectrum ---------- */
  if (window.__FRAME_AUDIO && window.wallpaperRegisterAudioListener) {
    const mono = new Float32Array(64);
    window.wallpaperRegisterAudioListener(a => {
      if (!a || a.length < 128 || typeof window.livelyAudioListener !== "function") return;
      for (let i = 0; i < 64; i++) mono[i] = Math.max(a[i] || 0, a[i + 64] || 0);
      window.livelyAudioListener(mono);
    });
  }

  /* ---------- 3. Pause: frame-rust keeps queued frames while paused, so a restarted loop would run twice ---------- */
  const raf = window.requestAnimationFrame.bind(window), caf = window.cancelAnimationFrame.bind(window), pending = new Map();
  window.requestAnimationFrame = cb => {
    if (pending.has(cb)) return pending.get(cb);
    const id = raf(t => { pending.delete(cb); cb(t); });
    pending.set(cb, id); return id;
  };
  window.cancelAnimationFrame = id => { for (const [cb, i] of pending) if (i === id) { pending.delete(cb); break; } caf(id); };

  /* ---------- 4. Mouse: frame-rust sends events to the last registered element, not to the one under the cursor ---------- */
  if (!window.__FRAME_MOUSE) return;
  const own = new WeakSet();
  let downEl = null, upEl = null, captured = null;
  const setCap = Element.prototype.setPointerCapture, relCap = Element.prototype.releasePointerCapture;
  Element.prototype.setPointerCapture = function (id) { try { setCap.call(this, id); } catch (e) { if (downEl) captured = this; } };
  Element.prototype.releasePointerCapture = function (id) { try { relCap.call(this, id); } catch (e) { captured = null; } };
  const redirect = e => {
    if (e.isTrusted || own.has(e)) return;
    e.stopImmediatePropagation();
    const at = document.elementFromPoint(e.clientX, e.clientY) || document.body;
    let el = at;
    if (e.type.startsWith("pointer") && captured) el = captured;
    if (e.type === "pointerdown") { downEl = at; captured = null; }
    if (e.type === "pointerup") { upEl = at; captured = null; }
    if (e.type === "click") {             // like a real click: common ancestor of press and release
      el = upEl || at;
      while (el && downEl && !el.contains(downEl)) el = el.parentElement;
      downEl = upEl = null;
      if (!el || !el.isConnected) return;
    }
    const o = { bubbles: true, cancelable: true, composed: true, view: window, detail: e.type === "click" ? 1 : 0,
      clientX: e.clientX, clientY: e.clientY, screenX: e.clientX, screenY: e.clientY, button: e.button, buttons: e.buttons };
    const n = e.type.startsWith("pointer")
      ? new PointerEvent(e.type, Object.assign(o, { pointerId: e.pointerId, pointerType: "mouse", isPrimary: true }))
      : new MouseEvent(e.type, o);
    own.add(n); el.dispatchEvent(n);
  };
  ["pointermove", "mousemove", "pointerdown", "mousedown", "pointerup", "mouseup", "click"].forEach(t => window.addEventListener(t, redirect, true));
})();
