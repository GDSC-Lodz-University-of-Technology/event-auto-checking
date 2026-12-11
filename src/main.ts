import { BevyApiClient, CheckInCoordinator, extractEventIdFromPath } from './checkin';
import { ConfigManager } from './config';
import { NiimbotPrinterController } from './printer';
import { CheckInDeskUi } from './ui';

const SPA_ROUTE_POLL_MS = 500;

function startDashboardController(): void {
  const configManager = new ConfigManager();
  const printer = new NiimbotPrinterController();
  const apiClient = new BevyApiClient();

  let activeEventId: number | null = null;
  let activeUi: CheckInDeskUi | null = null;
  let lastPathname = '';

  const syncRoute = (): void => {
    if (!document.body) {
      return;
    }

    const pathname = window.location.pathname;
    const dockPresent = document.getElementById('gdgqr-dock') !== null;

    if (pathname === lastPathname && activeUi !== null && dockPresent) {
      return;
    }
    lastPathname = pathname;

    const nextEventId = extractEventIdFromPath(pathname);

    if (nextEventId === activeEventId && dockPresent) {
      return;
    }

    if (activeUi) {
      activeUi.unmount();
      activeUi = null;
      activeEventId = null;
    }

    if (nextEventId === null) {
      return;
    }

    const coordinator = new CheckInCoordinator({
      eventId: nextEventId,
      apiClient,
      configManager,
      printer,
    });

    activeUi = new CheckInDeskUi({
      configManager,
      printer,
      coordinator,
    });
    activeUi.mount();
    activeEventId = nextEventId;
    console.info(`[gdgqr] Aktywowano skaner check-in dla eventu #${nextEventId}`);
  };

  syncRoute();

  window.addEventListener('popstate', syncRoute);
  window.addEventListener('urlchange', syncRoute);
  window.setInterval(syncRoute, SPA_ROUTE_POLL_MS);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', startDashboardController, { once: true });
} else {
  startDashboardController();
}
