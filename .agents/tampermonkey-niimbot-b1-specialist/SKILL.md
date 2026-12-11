---
name: tampermonkey-niimbot-b1-specialist
description: JavaScript specialist for building Tampermonkey userscripts that communicate with the Niimbot B1 thermal label printer using @mmote/niimbluelib. Use when the user asks to write, debug, architect, or set up a Tampermonkey script, userscript build pipeline (Vite or esbuild), Web Bluetooth or Web Serial integration, or configurable label rendering and printing workflow for a Niimbot B1 printer.
---

# Tampermonkey Niimbot B1 Specialist

Build, configure, and troubleshoot Tampermonkey userscripts that communicate with the Niimbot B1 thermal label printer via `@mmote/niimbluelib`, using a modern JS/TS build-tool setup and configurable label layouts.

## When to Use

- The user wants a Tampermonkey userscript that prints labels to a Niimbot B1 printer.
- The user needs help setting up a build-tool pipeline (Vite + `vite-plugin-monkey` or esbuild) to bundle `@mmote/niimbluelib` into a `.user.js` file.
- The user asks whether to use Web Bluetooth or Web Serial (USB) for a Niimbot B1 browser project.
- The user needs configurable label dimensions, canvas rendering (text, barcodes, QR codes), or debugging for `@mmote/niimbluelib` print jobs.

## Workflow

### 1. Recommend the Best Connection Transport

Evaluate the user's environment and recommend Web Bluetooth or Web Serial (USB) before writing code. Offer a toggleable abstraction only if the user explicitly needs both.

| Factor | Web Bluetooth (`NiimbotBluetoothClient`) | Web Serial (`NiimbotSerialClient`) |
| --- | --- | --- |
| Best for | Wireless desk setups, mobile/laptop convenience, quick ad-hoc printing | High-volume stations, fixed packing desks, maximum transfer stability |
| Connection reliability | Good, but sensitive to OS Bluetooth stack quirks and pairing drops | Typically more stable and faster packet throughput over USB |
| Browser support | Chromium-based browsers (Chrome, Edge, Brave) over HTTPS | Chromium-based browsers (Chrome, Edge, Brave) over HTTPS |
| Setup friction | Zero cables; requires Bluetooth permission prompt per origin/session | Requires USB cable; user selects COM/tty port in browser prompt |

Default recommendation: suggest **Web Serial** for dedicated desktop/packing workflows and **Web Bluetooth** for wireless or multi-location use. Note that Firefox and Safari generally lack native Web Bluetooth and Web Serial support.

### 2. Scaffold a Build-Tool Setup

Default to **Vite + `vite-plugin-monkey`** so `@mmote/niimbluelib` (and optional barcode/QR libraries) bundle cleanly into a single `.user.js` file without target-site CSP issues. Use **esbuild** only if the user asks for a minimal zero-framework script bundler.

Provide a concise project layout:

```text
niimbot-userscript/
  package.json
  vite.config.ts
  src/
    main.ts          # Entry point, DOM injection, menu commands
    config.ts        # Configurable label & printer settings (GM storage)
    printer.ts       # @mmote/niimbluelib client wrapper & print lifecycle
    renderer.ts      # HTML5 Canvas label layout & thresholding