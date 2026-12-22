# Light Table Ops

**An animated glass light-table console as a live desktop wallpaper for [frame-rust](https://github.com/aliumutidiz/frame-rust) (Windows 10/11).**
Map with flight radar, rain radar and weather warnings, aviation weather (METAR/TAF), forecast and per-thread system monitoring – all live, all clickable.

> Non-commercial **fan / community project**, inspired by the screen graphics of the film *Oblivion* (2013) by [GMUNK](https://gmunk.com/). Not affiliated with or endorsed by the film studio or the designer – every graphic was redrawn from scratch in code. See [Credits & legal](#credits--legal).

![Full layout – map](screenshots/full-map.jpg)
<sub>Screenshots, all for Edinburgh: map, half and strip come from the browser demo of the Lively edition (live data, simulated sensor values, placeholder icons); weather and system are rendered from this edition with simulated data.</sub>

---

## What it does

| | |
|---|---|
| **Map** | Dark vector map or satellite imagery, real UTMREF/MGRS grid, live aircraft (ADS-B) with click-for-details (route, type, registration, altitude profile), rain radar, DWD weather warnings as a large dot-matrix alert. Zoom, pan, re-center. |
| **Weather / METAR** | The 3 nearest reporting stations: cloud layers as a "funnel" with height scale, temperature/dew-point column, wind rings, decoded weather, flight category, TAF timeline (VFR/MVFR/IFR/LIFR). 48 h and 7-day forecast. |
| **System** | CPU load per thread with clock, GPU wireframe with load/temperature/VRAM history, RAM/VRAM/drive usage, top processes, drive activity, thermal data. |
| **Flights** | Traffic list sorted by distance: climbing / cruising / descending, select to highlight on the map. |
| **Side feeds** | Clock & uptime, current weather, traffic summary, network throughput, pressure trend, UV/pollen, mini synoptic map (rain / isobars / temperature), data-link status, event log, audio level. |
| **Details** | Click any panel – a detail drawer slides in and the layout shifts. |

### Three layouts – around your desktop icons

| Full | Half | Strip |
|---|---|---|
| ![Full](screenshots/full-weather.jpg) | ![Half](screenshots/half.jpg) | ![Strip](screenshots/strip.jpg) |

* **Full** – the whole free area next to your icons.
* **Half** – half of the free area.
* **Strip** – a narrow column (right, left or bottom). The strip never changes size; opening a view or a detail adds a panel next to it.
* Icon zone (columns, cell size, side) and console edges are adjustable in the frame-rust settings or by dragging the handles in the wallpaper (✎).
* Each monitor keeps its own layout (e.g. 4K + 1440p).

![System view](screenshots/full-system.jpg)

---

## Install

1. Download **`Light-Table-Ops-frame-rust.zip`** from [Releases](../../releases/latest). Do not unzip it.
2. In frame-rust open **Import**, choose the zip (or drag it into the window) and apply it to your screen(s).
3. Enter your place under **Place** in the settings panel next to the wallpaper.
4. ⚙ in the wallpaper opens the setup for everything else, ✎ lets you drag the layout.

frame-rust passes neither keyboard nor mouse wheel to wallpapers, so place, proxy URL and sensor port are text fields in the frame-rust settings. Every change there restarts the wallpaper for a moment. Zoom the map with **+** and **−**, drag to pan.

Works without any account or API key, without Steam and without Wallpaper Engine. Weather, METAR/TAF, rain radar and warnings are fetched directly. Built for frame-rust 2.4.0.

### Optional: flight radar (ADS-B proxy)

The free ADS-B services can't be queried directly from a wallpaper. Upload [`adsb.php`](Light-Table-Ops/adsb.php) to any PHP web space you own, then enter its URL under **ADS-B proxy URL** in the frame-rust settings. Guide: [`PROXY-HOSTING.txt`](Light-Table-Ops/PROXY-HOSTING.txt). Please run it for yourself only – the data sources are non-commercial.

### Recommended: Bridge-Ops-Sensor (Windows)

A small, readable PowerShell helper (folder [`Bridge-Ops-Sensor`](Bridge-Ops-Sensor)) that delivers all system values, because frame-rust provides none: CPU, GPU and RAM load, network, load and clock per thread, top processes, drives, VRAM, GPU temperature, uptime. Download the sensor zip from [Releases](../../releases/latest), unzip it and run `Install.cmd`. frame-rust needs version **2.2.1 or newer**. It only listens on `127.0.0.1` and answers only wallpapers.

* **Standard mode** – no admin rights.
* **Extended mode** – adds CPU temperature, power and core clocks via [LibreHardwareMonitor](https://github.com/LibreHardwareMonitor/LibreHardwareMonitor) (downloaded during install, MPL-2.0) and the PawnIO driver (e.g. installed with Fan Control). Runs as a Windows task with admin rights; one UAC prompt during install.

Without the sensor the wallpaper still works; the system area then shows demo values, marked as such.

### Browser demo

**[▶ Open the live demo](https://e11i0t09.github.io/Light-Table-Ops/demo/)** – the Lively edition in any desktop browser: live data for Edinburgh, simulated sensor values and placeholder icons. It looks and works the same.

---

## Settings

Layout · strip side/width · icon zone · main view · map style · place · ADS-B proxy · range · units (aviation / metric) · interface size · brightness · night dimming (auto/on/off) · animation intensity · frame-rate limit · boot sequence · sensor port · edit layout.

---

## What is different from the Lively edition

Same wallpaper, other host. [`frame-adapter.js`](Light-Table-Ops/frame-adapter.js) translates between frame-rust's Wallpaper Engine web API and the original code: settings, audio, mouse clicks, pausing. The settings list lives in [`project.json`](Light-Table-Ops/project.json).

Looking for Lively Wallpaper? → **[Light-Table-Ops](https://github.com/E11i0t09/Light-Table-Ops)**

---

## Credits & legal

**Inspiration** – the on-screen UI of the film *Oblivion* (2013, Universal Pictures, directed by Joseph Kosinski), designed by **GMUNK (Bradley G. Munkowitz)** – <https://gmunk.com/>.
This is a non-commercial fan / community project. It contains no original artwork, film frames, logos, photos, fonts or text from the film; all graphics are independent re-drawings in code. Not affiliated with, endorsed or approved by Universal Pictures, GMUNK or any other rights holder. Names are used only to credit the inspiration; trademarks and copyrights belong to their owners.

**Data** – Open-Meteo (CC BY 4.0) · CAMS / Copernicus via Open-Meteo · MET Norway (NLOD / CC BY 4.0), fallback aviationweather.gov · RainViewer · Deutscher Wetterdienst (DWD) · airplanes.live / adsb.lol (ODbL) and hexdb.io via your own proxy · OurAirports (public domain) · Natural Earth (public domain).
**Maps** – OpenFreeMap, © OpenMapTiles, © OpenStreetMap contributors (ODbL) · optional imagery © Esri, Maxar, Earthstar Geographics (private use).
**Software & fonts** – MapLibre GL JS (BSD-3-Clause) · Oxanium by Severin Meyer (SIL OFL 1.1) · LibreHardwareMonitor (MPL-2.0, downloaded only in the sensor's extended mode).

**Host app** – [frame-rust](https://github.com/aliumutidiz/frame-rust) by aliumutidiz (MIT or Apache-2.0), a separate project. This wallpaper is not affiliated with or endorsed by it, and contains none of its code.

**No warranty.** Weather warnings: only official warnings count. METAR/TAF and flight radar are **not** for flight planning or navigation.

**License** – © 2026 E11iot – [CC BY-NC-ND 4.0](LICENSE.md): use and share unchanged, with attribution, non-commercial, no published derivatives. Third-party data, maps, software and fonts keep their own licenses – details in [LEGAL.md](LEGAL.md).
