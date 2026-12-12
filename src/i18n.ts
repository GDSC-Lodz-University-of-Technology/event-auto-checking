export type Locale = 'pl' | 'en';

export const SUPPORTED_LOCALES: ReadonlyArray<{ code: Locale; label: string }> = Object.freeze([
  { code: 'pl', label: 'Polski (PL)' },
  { code: 'en', label: 'English (EN)' },
]);

export interface Translations {
  // Dock
  dockOpenScanner: string;
  dockPrinterTooltip: string;
  dockSettingsTooltip: string;
  dockPrinterDryRun: string;
  dockPrinterConnected: string;
  dockPrinterConnect: (transport: string) => string;

  // Topbar
  printerDisconnected: string;
  printerConnecting: (transport: string) => string;
  printerPrinting: (progress: number | null) => string;
  printerError: (msg: string) => string;
  btnConnectPrinter: (transport: string) => string;
  btnDisconnectPrinter: string;
  btnReprint: string;
  btnReprintAttendee: (name: string) => string;
  btnDryRunOn: string;
  btnDryRunOff: string;
  btnSettings: string;
  btnCloseEsc: string;

  // Scanner card
  scannerTitle: string;
  scannerSubtitle: string;
  statusStart: string;
  statusLoadingAttendees: string;
  statusReady: (count: number, printerHint: string) => string;
  hintDryRun: string;
  hintPrinterReady: string;
  hintRememberPrinter: string;

  // Preview card & font override
  previewTitle: string;
  previewDimBadge: (w: number, h: number, dir: string, density: number) => string;
  previewEmpty: string;
  previewWaiting: string;
  previewMeta: (params: {
    who: string;
    widthMm: number;
    heightMm: number;
    widthPx: number;
    heightPx: number;
    printheadColsPx: number;
    fontSizePx: number;
    fontSizeMode: 'auto' | 'manual';
    lineCount: number;
    dryRun: boolean;
  }) => string;
  fontSizeLabel: string;
  fontSizeResetBtn: string;
  fontSizeResetTooltip: string;
  fontSizeAutoLabel: string;
  fontSizeDefaultSuffix: string;

  // Quick test box
  testBoxTitle: string;
  testFirstPlaceholder: string;
  testLastPlaceholder: string;
  btnTestPreview: string;
  btnTestPrint: string;

  // Settings modal
  settingsTitle: string;
  cfgLanguageLabel: string;
  cfgTransportLabel: string;
  cfgTransportSerial: string;
  cfgTransportBluetooth: string;
  cfgTransportHint: string;
  cfgPresetsLabel: string;
  cfgPresetDefaultSuffix: string;
  cfgWidthLabel: string;
  cfgHeightLabel: string;
  cfgDirectionLabel: string;
  cfgDirectionTop: string;
  cfgDirectionLeft: string;
  cfgDensityLabel: string;
  cfgDefaultFontSizeLabel: string;
  cfgDefaultFontSizeHint: string;
  cfgPaperLabel: string;
  cfgPaperWithGaps: string;
  cfgPaperBlack: string;
  cfgPaperTransparent: string;
  cfgPaperContinuous: string;
  cfgThresholdLabel: string;
  cfgAutoPrintLabel: string;
  cfgDryRunLabel: string;
  btnResetDefaults: string;
  btnCancel: string;
  btnSaveSettings: string;

  // Status notifications & outcomes
  statusPrinterDisconnected: string;
  statusPrinterConnected: (name: string) => string;
  statusPrinterConnectErr: (msg: string) => string;
  statusReprintDryRun: (who: string) => string;
  statusReprintOk: (who: string) => string;
  statusReprintErr: (msg: string) => string;
  statusTestPreview: (w: number, h: number, who: string) => string;
  statusTestPrintDryRun: (who: string) => string;
  statusTestPrintOk: (who: string) => string;
  statusTestPrintErr: (msg: string) => string;

  outcomeNotFound: (code: string) => string;
  outcomeWrongEvent: (wrongEventId: string) => string;
  outcomeAlreadyCheckedIn: (name: string) => string;
  outcomeCheckInError: (msg: string) => string;
  outcomeCheckedInPrinted: (name: string, ticket: string) => string;
  outcomeCheckedInDryRun: (name: string, ticket: string) => string;
  outcomeCheckedInPrintSkipped: (name: string, ticket: string) => string;
  outcomeCheckedInPrintError: (name: string, isNotConnected: boolean, msg: string) => string;
}

const PL: Translations = {
  dockOpenScanner: '📷 Skaner check-in',
  dockPrinterTooltip: 'Połącz / rozłącz drukarkę Niimbot B1',
  dockSettingsTooltip: 'Ustawienia',
  dockPrinterDryRun: '🧪 B1: Dry-Run',
  dockPrinterConnected: '🟢 B1 połączona',
  dockPrinterConnect: (transport) => `⚪ Połącz B1 (${transport})`,

  printerDisconnected: 'Drukarka niepołączona',
  printerConnecting: (transport) => `Łączenie (${transport})…`,
  printerPrinting: (pct) => `Drukowanie${pct !== null ? ` ${pct}%` : ''}…`,
  printerError: (msg) => `Błąd drukarki: ${msg}`,
  btnConnectPrinter: (transport) => `🔌 Połącz drukarkę (${transport})`,
  btnDisconnectPrinter: '🔌 Rozłącz drukarkę',
  btnReprint: '🖨️ Drukuj ponownie',
  btnReprintAttendee: (name) => `🖨️ Drukuj ponownie (${name})`,
  btnDryRunOn: '🧪 Dry-Run: WŁĄCZONY',
  btnDryRunOff: '🧪 Dry-Run: wył.',
  btnSettings: '⚙️ Ustawienia',
  btnCloseEsc: '✕ Zamknij (Esc)',

  scannerTitle: '📷 Skaner biletów QR (Bevy)',
  scannerSubtitle: 'Auto check-in + wydruk identyfikatora',
  statusStart: 'Start…',
  statusLoadingAttendees: 'Ładuję listę uczestników z Bevy…',
  statusReady: (count, printerHint) => `Gotowe — pokaż kod QR (${count} os.)${printerHint}`,
  hintDryRun: ' · 🧪 Tryb Dry-Run',
  hintPrinterReady: ' · 🟢 Drukarka B1 gotowa',
  hintRememberPrinter: ' · ⚪ Pamiętaj połączyć drukarkę B1',

  previewTitle: '🏷️ Podgląd etykiety Niimbot B1',
  previewDimBadge: (w, h, dir, density) => `${w}×${h} mm · kierunek: ${dir} · gęstość: ${density}`,
  previewEmpty:
    'Zeskanuj kod QR lub użyj pola testowego poniżej, aby zobaczyć podgląd 50×30 mm (1-bit).',
  previewWaiting: 'Oczekiwanie na pierwszego uczestnika…',
  previewMeta: ({
    who,
    widthMm,
    heightMm,
    widthPx,
    heightPx,
    printheadColsPx,
    fontSizePx,
    fontSizeMode,
    lineCount,
    dryRun,
  }) => {
    const modeLabel = fontSizeMode === 'auto' ? 'auto wg długości' : 'ręczny rozmiar';
    const lineWord = lineCount === 1 ? 'linia' : 'linie';
    return (
      `Uczestnik: ${who} · Rozmiar: ${widthMm}×${heightMm} mm ` +
      `(${widthPx}×${heightPx} px @ 203 DPI, głowica: ${printheadColsPx} px) · ` +
      `Czcionka: ${fontSizePx}px (${modeLabel}, ${lineCount} ${lineWord})` +
      (dryRun ? ' · [TRYB DRY-RUN]' : '')
    );
  },
  fontSizeLabel: '🔤 Rozmiar czcionki:',
  fontSizeResetBtn: '↺ Domyślny',
  fontSizeResetTooltip: 'Przywróć domyślny rozmiar czcionki z ustawień',
  fontSizeAutoLabel: 'Auto (wg długości imienia i nazwiska)',
  fontSizeDefaultSuffix: ' — domyślny',

  testBoxTitle: '🧪 Szybki test / podgląd bez skanowania QR:',
  testFirstPlaceholder: 'Imię (np. Adam)',
  testLastPlaceholder: 'Nazwisko (np. Jóźwiak)',
  btnTestPreview: '👁️ Podgląd (Dry-Run)',
  btnTestPrint: '🖨️ Wydruk testowy',

  settingsTitle: '⚙️ Ustawienia',
  cfgLanguageLabel: 'Język interfejsu / Language',
  cfgTransportLabel: 'Transport połączenia',
  cfgTransportSerial: 'USB — Web Serial (Zalecane na zatłoczony event desk)',
  cfgTransportBluetooth: 'Bluetooth — Web Bluetooth (Tryb awaryjny)',
  cfgTransportHint:
    'USB gwarantuje brak zakłóceń 2.4 GHz, ładowanie baterii i brak pomyłek przy kilku drukarkach B1 obok siebie.',
  cfgPresetsLabel: 'Szybki wybór rozmiaru etykiety',
  cfgPresetDefaultSuffix: ' (Domyślna)',
  cfgWidthLabel: 'Szerokość (mm)',
  cfgHeightLabel: 'Wysokość (mm)',
  cfgDirectionLabel: 'Kierunek druku',
  cfgDirectionTop: 'top (Domyślny dla B1 — wzdłuż rolki)',
  cfgDirectionLeft: 'left (Obrót 90° zgodnie z zegarem)',
  cfgDensityLabel: 'Gęstość druku (1–5)',
  cfgDefaultFontSizeLabel: 'Domyślna wielkość czcionki',
  cfgDefaultFontSizeHint:
    '„Auto” automatycznie dobiera wielkość czcionki do długości imienia i nazwiska. Możesz ją tymczasowo nadpisać w sekcji druku.',
  cfgPaperLabel: 'Typ papieru (B1)',
  cfgPaperWithGaps: 'Z przerwami (WithGaps — standard)',
  cfgPaperBlack: 'Czarny znacznik (Black)',
  cfgPaperTransparent: 'Przezroczysty (Transparent)',
  cfgPaperContinuous: 'Ciągły (Continuous)',
  cfgThresholdLabel: 'Próg czerni 1-bit (32–240)',
  cfgAutoPrintLabel: 'Automatycznie drukuj identyfikator po udanym check-in',
  cfgDryRunLabel: '🧪 Tryb Dry-Run (generuj podgląd 50×30 mm bez wysyłania do drukarki)',
  btnResetDefaults: 'Przywróć domyślne',
  btnCancel: 'Anuluj',
  btnSaveSettings: 'Zapisz ustawienia',

  statusPrinterDisconnected: '🔌 Rozłączono drukarkę Niimbot B1.',
  statusPrinterConnected: (name) => `🟢 Połączono z drukarką: ${name}`,
  statusPrinterConnectErr: (msg) => `❌ Nie udało się połączyć z drukarką: ${msg}`,
  statusReprintDryRun: (who) => `🧪 [Dry-Run] Odświeżono podgląd etykiety: ${who}`,
  statusReprintOk: (who) => `🖨️ Wydrukowano ponownie etykietę: ${who}`,
  statusReprintErr: (msg) => `❌ Błąd ponownego wydruku: ${msg}`,
  statusTestPreview: (w, h, who) => `🧪 Wygenerowano podgląd 1-bit (${w}×${h} mm): ${who}`,
  statusTestPrintDryRun: (who) =>
    `🧪 [Tryb Dry-Run aktywny] Podgląd gotowy dla: ${who} (wyłącz Dry-Run, aby wysłać do drukarki)`,
  statusTestPrintOk: (who) => `🖨️ Wydruk testowy zakończony: ${who}`,
  statusTestPrintErr: (msg) => `❌ Błąd wydruku testowego: ${msg}`,

  outcomeNotFound: (code) => `❌ Nie znaleziono biletu: ${code}`,
  outcomeWrongEvent: (wrongEventId) => `❌ Bilet na inny event (${wrongEventId})`,
  outcomeAlreadyCheckedIn: (name) => `⚠️ ${name} — już odznaczony (brak duplikatu wydruku)`,
  outcomeCheckInError: (msg) => `❌ Błąd check-in: ${msg}`,
  outcomeCheckedInPrinted: (name, ticket) => `✅ ${name}${ticket} · 🖨️ Wydrukowano`,
  outcomeCheckedInDryRun: (name, ticket) => `✅ ${name}${ticket} · 🧪 Podgląd Dry-Run`,
  outcomeCheckedInPrintSkipped: (name, ticket) =>
    `✅ ${name}${ticket} (auto-wydruk wyłączony)`,
  outcomeCheckedInPrintError: (name, isNotConnected, msg) => {
    const hint = isNotConnected
      ? 'Połącz drukarkę B1 i kliknij „Drukuj ponownie”'
      : `${msg} — kliknij „Drukuj ponownie”`;
    return `✅ Odznaczono: ${name} · ⚠️ Brak wydruku (${hint})`;
  },
};

const EN: Translations = {
  dockOpenScanner: '📷 Check-in Scanner',
  dockPrinterTooltip: 'Connect / disconnect Niimbot B1 printer',
  dockSettingsTooltip: 'Settings',
  dockPrinterDryRun: '🧪 B1: Dry-Run',
  dockPrinterConnected: '🟢 B1 connected',
  dockPrinterConnect: (transport) => `⚪ Connect B1 (${transport})`,

  printerDisconnected: 'Printer disconnected',
  printerConnecting: (transport) => `Connecting (${transport})…`,
  printerPrinting: (pct) => `Printing${pct !== null ? ` ${pct}%` : ''}…`,
  printerError: (msg) => `Printer error: ${msg}`,
  btnConnectPrinter: (transport) => `🔌 Connect printer (${transport})`,
  btnDisconnectPrinter: '🔌 Disconnect printer',
  btnReprint: '🖨️ Reprint',
  btnReprintAttendee: (name) => `🖨️ Reprint (${name})`,
  btnDryRunOn: '🧪 Dry-Run: ON',
  btnDryRunOff: '🧪 Dry-Run: off',
  btnSettings: '⚙️ Settings',
  btnCloseEsc: '✕ Close (Esc)',

  scannerTitle: '📷 QR Ticket Scanner (Bevy)',
  scannerSubtitle: 'Auto check-in + badge printing',
  statusStart: 'Ready…',
  statusLoadingAttendees: 'Loading attendee list from Bevy…',
  statusReady: (count, printerHint) => `Ready — show QR code (${count} attendees)${printerHint}`,
  hintDryRun: ' · 🧪 Dry-Run mode',
  hintPrinterReady: ' · 🟢 B1 printer ready',
  hintRememberPrinter: ' · ⚪ Connect B1 printer to auto-print',

  previewTitle: '🏷️ Niimbot B1 Label Preview',
  previewDimBadge: (w, h, dir, density) => `${w}×${h} mm · dir: ${dir} · density: ${density}`,
  previewEmpty:
    'Scan a QR code or use the test box below to inspect the 50×30 mm (1-bit) preview.',
  previewWaiting: 'Waiting for first attendee…',
  previewMeta: ({
    who,
    widthMm,
    heightMm,
    widthPx,
    heightPx,
    printheadColsPx,
    fontSizePx,
    fontSizeMode,
    lineCount,
    dryRun,
  }) => {
    const modeLabel = fontSizeMode === 'auto' ? 'auto by length' : 'manual size';
    const lineWord = lineCount === 1 ? 'line' : 'lines';
    return (
      `Attendee: ${who} · Size: ${widthMm}×${heightMm} mm ` +
      `(${widthPx}×${heightPx} px @ 203 DPI, printhead: ${printheadColsPx} px) · ` +
      `Font: ${fontSizePx}px (${modeLabel}, ${lineCount} ${lineWord})` +
      (dryRun ? ' · [DRY-RUN MODE]' : '')
    );
  },
  fontSizeLabel: '🔤 Font size:',
  fontSizeResetBtn: '↺ Default',
  fontSizeResetTooltip: 'Reset to default font size from settings',
  fontSizeAutoLabel: 'Auto (fit by name length)',
  fontSizeDefaultSuffix: ' — default',

  testBoxTitle: '🧪 Quick test / preview without scanning QR:',
  testFirstPlaceholder: 'First name (e.g. Adam)',
  testLastPlaceholder: 'Surname (e.g. Jóźwiak)',
  btnTestPreview: '👁️ Preview (Dry-Run)',
  btnTestPrint: '🖨️ Test print',

  settingsTitle: '⚙️ Settings',
  cfgLanguageLabel: 'Language / Język',
  cfgTransportLabel: 'Connection transport',
  cfgTransportSerial: 'USB — Web Serial (Recommended for busy event desks)',
  cfgTransportBluetooth: 'Bluetooth — Web Bluetooth (Fallback)',
  cfgTransportHint:
    'USB avoids 2.4 GHz congestion, keeps the B1 charged all day, and prevents pairing with a neighboring desk printer.',
  cfgPresetsLabel: 'Label size presets',
  cfgPresetDefaultSuffix: ' (Default)',
  cfgWidthLabel: 'Width (mm)',
  cfgHeightLabel: 'Height (mm)',
  cfgDirectionLabel: 'Print direction',
  cfgDirectionTop: 'top (B1 native feed)',
  cfgDirectionLeft: 'left (Rotated 90° clockwise)',
  cfgDensityLabel: 'Print density (1–5)',
  cfgDefaultFontSizeLabel: 'Default font size',
  cfgDefaultFontSizeHint:
    '"Auto" dynamically scales font size to fit attendee name length. Can be temporarily overridden in the printing section.',
  cfgPaperLabel: 'Paper type (B1)',
  cfgPaperWithGaps: 'With gaps (WithGaps — standard)',
  cfgPaperBlack: 'Black mark (Black)',
  cfgPaperTransparent: 'Transparent',
  cfgPaperContinuous: 'Continuous',
  cfgThresholdLabel: '1-bit black threshold (32–240)',
  cfgAutoPrintLabel: 'Automatically print badge after successful check-in',
  cfgDryRunLabel: '🧪 Dry-Run mode (render 50×30 mm preview without sending to printer)',
  btnResetDefaults: 'Reset defaults',
  btnCancel: 'Cancel',
  btnSaveSettings: 'Save settings',

  statusPrinterDisconnected: '🔌 Niimbot B1 printer disconnected.',
  statusPrinterConnected: (name) => `🟢 Connected to printer: ${name}`,
  statusPrinterConnectErr: (msg) => `❌ Failed to connect printer: ${msg}`,
  statusReprintDryRun: (who) => `🧪 [Dry-Run] Refreshed label preview: ${who}`,
  statusReprintOk: (who) => `🖨️ Reprinted badge: ${who}`,
  statusReprintErr: (msg) => `❌ Reprint failed: ${msg}`,
  statusTestPreview: (w, h, who) => `🧪 Rendered 1-bit preview (${w}×${h} mm): ${who}`,
  statusTestPrintDryRun: (who) =>
    `🧪 [Dry-Run active] Preview ready for: ${who} (disable Dry-Run to send to printer)`,
  statusTestPrintOk: (who) => `🖨️ Test print completed: ${who}`,
  statusTestPrintErr: (msg) => `❌ Test print failed: ${msg}`,

  outcomeNotFound: (code) => `❌ Ticket not found: ${code}`,
  outcomeWrongEvent: (wrongEventId) => `❌ Ticket belongs to another event (${wrongEventId})`,
  outcomeAlreadyCheckedIn: (name) => `⚠️ ${name} — already checked in (duplicate print skipped)`,
  outcomeCheckInError: (msg) => `❌ Check-in error: ${msg}`,
  outcomeCheckedInPrinted: (name, ticket) => `✅ ${name}${ticket} · 🖨️ Printed`,
  outcomeCheckedInDryRun: (name, ticket) => `✅ ${name}${ticket} · 🧪 Dry-Run Preview`,
  outcomeCheckedInPrintSkipped: (name, ticket) =>
    `✅ ${name}${ticket} (auto-print disabled)`,
  outcomeCheckedInPrintError: (name, isNotConnected, msg) => {
    const hint = isNotConnected
      ? 'Connect B1 printer and click "Reprint"'
      : `${msg} — click "Reprint"`;
    return `✅ Checked in: ${name} · ⚠️ Not printed (${hint})`;
  },
};

export const TRANSLATIONS: Record<Locale, Translations> = {
  pl: PL,
  en: EN,
};

export function sanitizeLocale(value: unknown): Locale {
  return value === 'en' ? 'en' : 'pl';
}

export function getTranslations(locale: Locale): Translations {
  return TRANSLATIONS[locale] ?? PL;
}
