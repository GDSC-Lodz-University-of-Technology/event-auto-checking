# GDG QR Check-in + Niimbot B1 Badge Printer

Tampermonkey userscript for live **GDG / DevFest** registration desks running on **Bevy** (`https://gdg.community.dev/dashboard/*/events/*`).  
It extends the webcam QR check-in workflow so that as soon as an attendee is checked in, their **name and surname** are rendered onto a crisp 1-bit **50×30 mm** label and printed automatically on a **Niimbot B1** thermal label printer using [`@mmote/niimbluelib`](https://github.com/MultiMote/niimbluelib).

---

## Why Web Serial (USB) Is the Default Transport for Event Desks

| Factor | Web Serial over USB (`NiimbotSerialClient`) — **Recommended Default** | Web Bluetooth (`NiimbotBluetoothClient`) — **Fallback** |
| --- | --- | --- |
| **RF congestion resilience** | **Immune** to 2.4 GHz congestion from hundreds of attendee phones, watches, and Wi-Fi APs | Prone to GATT packet drops and latency spikes in crowded lobbies |
| **Multi-desk safety** | **Guaranteed 1:1 physical cable mapping** between each check-in laptop and its printer | Easy to accidentally pair with an adjacent desk's `B1-...` printer |
| **All-day power** | **Continuously charges** the Niimbot B1 battery while printing | Runs on battery; risks auto-sleep or mid-rush depletion |
| **Transfer speed & stability** | Fast 115200-baud USB CDC serial transfer with zero BLE GATT reconnect quirks | Lower BLE MTU throughput; occasional OS BLE stack drops |

> **Browser requirement:** Both Web Serial and Web Bluetooth require a Chromium-based desktop browser (**Google Chrome**, **Microsoft Edge**, or **Brave**) over HTTPS (`https://gdg.community.dev`). Firefox and Safari do not support Web Serial or Web Bluetooth natively.

An optional **Web Bluetooth** fallback remains selectable in **⚙️ Settings** in case a desk laptop lacks a USB data port/adapter.

---

## Project Structure

```text
checkin-and-print-gdg/
├── package.json
├── tsconfig.json
├── vite.config.ts              # Vite + vite-plugin-monkey single-file .user.js build
├── vitest.config.ts            # Vitest jsdom unit test configuration
├── dist/
│   └── checkin-and-print-gdg.user.js   # Built self-contained Tampermonkey bundle
├── src/
│   ├── main.ts                 # Userscript entry point & Bevy URL bootstrap
│   ├── config.ts               # Persistent Tampermonkey GM storage & validation
│   ├── renderer.ts             # 50x30 mm Canvas layout, UTF-8 auto-fit/wrap & 1-bit thresholding
│   ├── printer.ts              # @mmote/niimbluelib B1 lifecycle, heartbeat, dry-run & reprint
│   ├── checkin.ts              # Bevy API client, QR matching & duplicate-scan protection
│   ├── ui.ts                   # Fullscreen scanner cockpit, live 1-bit preview & settings modal
│   └── env.d.ts                # Ambient Web Serial / Web Bluetooth / BarcodeDetector types
└── tests/
    ├── renderer.test.ts        # Sizing (384x240 clamping), UTF-8 diacritics, wrapping & thresholding
    ├── printer.test.ts         # Mocked @mmote/niimbluelib connect/disconnect, B1 print task & dry-run
    └── checkin.test.ts         # QR formats, duplicate-scan guards & error recovery
```

---

## Build & Test

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run automated unit tests:**
   ```bash
   npm test
   ```

3. **Build the production Tampermonkey userscript (minified by default):**
   ```bash
   npm run build
   ```
   Or build an unminified, human-readable bundle (for auditing/debugging):
   ```bash
   npm run build:readable
   ```
   This compiles TypeScript and bundles `@mmote/niimbluelib` + `jsqr` into a single, self-contained file (no external CDN `@require` calls):
   ```text
   dist/checkin-and-print-gdg.user.js
   ```

---

## Tampermonkey Setup

1. Install the **Tampermonkey** (or **Violentmonkey**) extension in Google Chrome, Edge, or Brave.
   - **Important (Chrome 138+ / Manifest V3):** Open `chrome://extensions`, click **Details (`Szczegóły`)** on **Tampermonkey**, and turn **ON** **`Allow User Scripts` (`Zezwalaj na skrypty użytkowników`)** (on older Chrome versions, turn ON **Developer Mode** in the top-right of `chrome://extensions`). Also verify **Site access** is set to **On all sites**. Without this toggle, Tampermonkey lists the script as enabled in its popup menu (without a red `1` badge on the extension icon), and Chrome silently blocks script execution.
2. Install `dist/checkin-and-print-gdg.user.js` using one of these methods:
   - **Drag & drop:** Open Tampermonkey Dashboard → Utilities (or drag `dist/checkin-and-print-gdg.user.js` onto an open Chrome tab) and click **Install**.
   - **Local file URL:** Enable *"Allow access to file URLs"* in Tampermonkey's extension details on `chrome://extensions`, then open `file:///.../dist/checkin-and-print-gdg.user.js` in Chrome.
   - **Dev mode (`npm run dev`):** Starts Vite's local userscript server and opens the install prompt automatically.
3. Navigate to your Bevy event dashboard:
   ```text
   https://gdg.community.dev/dashboard/<chapter>/events/<eventId>/
   ```
   A floating dock (`📷 Skaner check-in` · `⚪ Połącz B1 (USB)` · `⚙️`) appears in the bottom-right corner.

---

## Connecting the Niimbot B1 & Desk Operation

1. **Physical preparation:**
   - Load a **50×30 mm** white thermal gap-label roll into the Niimbot B1 and press the power button once so the roll calibrates to the tear edge.
   - Connect the Niimbot B1 to the laptop with a **USB data cable** (ensure it is not a charge-only cable).
2. **Connect in browser (User Gesture):**
   - Click **`📷 Skaner check-in`** (or **`⚪ Połącz B1 (USB)`** on the bottom-right dock).
   - Click **`🔌 Połącz drukarkę (USB)`** and select the Niimbot USB Serial port in Chrome's prompt.
   - Once connected, the status indicator turns green (`🟢 Niimbot B1 · 🔋XX%`). The connection stays open across check-ins and even if you close/reopen the webcam overlay.
3. **Scanning & Auto-Printing:**
   - Hold an attendee's Bevy confirmation email QR (`<eventId>:<attendeeId>`) or ticket QR (`GOOGA...<attendeeId>`) in front of the webcam.
   - Both light-mode and dark-mode (inverted) QR codes are supported automatically.
   - On first valid scan:
     1. `PUT /api/attendee/checkin/` marks the attendee checked in on Bevy.
     2. Their **first name and surname** are rendered onto a 1-bit monochrome canvas and printed automatically on the B1.
4. **Duplicate-Scan Protection:**
   - Repeated camera frames within the cooldown window (`4000 ms` default) are ignored silently.
   - Scanning an already checked-in attendee again (even minutes later or via an alternate QR format) displays `⚠️ Już odznaczony` and **never prints an accidental duplicate badge**, while staging their badge in the preview pane in case a volunteer wants to click **Reprint**.
5. **Manual Reprint:**
   - Click **`🖨️ Drukuj ponownie (<Imię Nazwisko>)`** in the top bar at any time to print another copy for the most recently scanned attendee (e.g., if a sticker folded or paper ran out mid-print).

---

## Dry-Run / Label Preview Mode (Testing Without a Printer)

You can verify check-in behavior and inspect the exact 1-bit rendered **50×30 mm** (`384×240 px @ 203 DPI`) canvas without attaching a physical Niimbot B1:

1. Open **`📷 Skaner check-in`** and click **`🧪 Dry-Run: wył.`** in the top bar so it switches to **`🧪 Dry-Run: WŁĄCZONY`** (or enable Dry-Run in **⚙️ Settings** / Tampermonkey's extension menu).
2. Either:
   - **Use the built-in Quick Test box** on the right card: click sample presets (`Adam Jóźwiak`, `Grzegorz Brzęczyszczykiewicz`, `Aleksandra Kowalska-Nowakowska`) or type any custom UTF-8 name and click **`👁️ Podgląd (Dry-Run)`**, or
   - **Scan a real QR code**: Bevy check-in executes normally, hardware transmission is skipped, and the exact 1-bit thermal bitmap renders into the **Podgląd etykiety Niimbot B1** card alongside pixel dimensions and chosen font size.

---

## Configuring Label Settings

Click **`⚙️ Ustawienia etykiety`** (stored persistently via Tampermonkey `GM_setValue`):

| Setting | Default | Notes |
| --- | --- | --- |
| **Transport** | `serial` (USB) | Switch to `bluetooth` only as a wireless fallback |
| **Width × Height (mm)** | `50` × `30` mm | Quick presets for `50×30`, `40×30`, `50×50`, `40×20`, `30×20` mm; custom `15–100` mm |
| **Print Direction** | `top` | Native B1 feed orientation. Use `left` to rotate 90° clockwise |
| **Print Density** | `3` | Range `1–5` (`3` is Niimbot B1 hardware default; use `4–5` for darker text) |
| **Default Font Size** | `auto` | Dynamically calculates font size based on name length (`Imię` line 1, `Nazwisko` line 2, wrapping to 3–4 lines for extra-long names), or locks a default `px` preset (`20–72 px`). Can also be temporarily overridden in the printing section via **`🔤 Rozmiar czcionki`** and reset with **`↺ Domyślny`** |
| **Paper Type** | `WithGaps` (`1`) | Standard die-cut stickers. Also supports `Black` (`2`), `Transparent` (`5`), `Continuous` (`3`) |
| **1-Bit Threshold** | `160` | Range `32–240`. Converts anti-aliased Canvas glyphs into crisp 1-bit thermal dots |
| **Auto-Print** | `true` | Automatically prints upon successful Bevy check-in |

> **Hardware Note on 50×30 mm Pixel Width (`384 px` vs `400 px`):**  
> At `203 DPI` (~`8 px/mm`), `50 mm` corresponds mathematically to `400 px`, whereas the physical Niimbot B1 thermal printhead contains **384 active heating dots** (`~48 mm` centered on the `50 mm` sticker roll). The renderer automatically clamps the printhead-axis dimension (`cols`) to `384 px` (`384×240 px` for `50×30 mm`), preventing the B1 firmware from clipping the rightmost 16 pixels and keeping centered names symmetrically aligned.

---

## Troubleshooting

- **No USB port appears in Chrome's Web Serial picker:**
  - Verify your USB-C/USB-A cable carries **data** (many bundled power-bank cables are charge-only).
  - Ensure the Niimbot B1 is powered **on** (solid/blinking LED) and not actively connected to the mobile Niimbot phone app over Bluetooth (disconnect Bluetooth on your phone if paired).
- **Linux `Failed to open serial port` / Permission Denied on `/dev/ttyACM0`:**
  - Add your Linux user to the serial group (`dialout` on Ubuntu/Debian/Fedora, `uucp` on Arch), then log out and back in:
    ```bash
    sudo usermod -aG dialout "$USER"
    ```
- **Web Serial / Web Bluetooth unavailable error:**
  - Confirm you are using Chrome, Edge, or Brave (not Firefox/Safari) on `https://gdg.community.dev`.
- **Text looks slightly faded or too thick on thermal paper:**
  - Adjust **Gęstość druku (Density)** between `3` and `5` in **⚙️ Settings**, or fine-tune **Próg czerni 1-bit (Threshold)** (`140` for thinner strokes, `180` for bolder strokes).
- **Printer disconnected mid-event (cable bumped or auto-off):**
  - Check-in scanning continues safely and marks the attendee checked in on Bevy. Reconnect via **`🔌 Połącz drukarkę (USB)`** and click **`🖨️ Drukuj ponownie`** to print their staged badge immediately.
