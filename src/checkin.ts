import type { ConfigManager } from './config';
import { PrinterNotConnectedError, type NiimbotPrinterController } from './printer';
import type { BadgeAttendee, RenderedBadge } from './renderer';

export interface BevyAttendeeRecord {
  id: number;
  first_name?: string | null;
  last_name?: string | null;
  email?: string | null;
  is_checked_in?: boolean;
  ticket_title?: string | null;
}

interface BevyEventResponse {
  chapter?: { id?: number | string } | number | string | null;
}

interface BevyAttendeeSearchResponse {
  results: BevyAttendeeRecord[];
  links?: {
    next?: string | null;
  };
}

export type MatchAttendeeResult =
  | { kind: 'matched'; attendee: BevyAttendeeRecord }
  | { kind: 'wrong-event'; wrongEventId: string }
  | { kind: 'not-found' };

export type ScanOutcome =
  | { status: 'ignored-empty' }
  | { status: 'cooldown'; code: string }
  | { status: 'not-found'; code: string }
  | { status: 'wrong-event'; code: string; wrongEventId: string }
  | { status: 'already-checked-in'; code: string; attendee: BadgeAttendee; displayName: string }
  | { status: 'checkin-error'; code: string; attendee: BadgeAttendee; displayName: string; errorMessage: string }
  | {
      status: 'checked-in-printed';
      code: string;
      attendee: BadgeAttendee;
      displayName: string;
      rendered: RenderedBadge;
    }
  | {
      status: 'checked-in-dry-run';
      code: string;
      attendee: BadgeAttendee;
      displayName: string;
      rendered: RenderedBadge;
    }
  | {
      status: 'checked-in-print-skipped';
      code: string;
      attendee: BadgeAttendee;
      displayName: string;
    }
  | {
      status: 'checked-in-print-error';
      code: string;
      attendee: BadgeAttendee;
      displayName: string;
       isNotConnected: boolean;
      errorMessage: string;
    };

export interface BevyApiDeps {
  fetchImpl?: typeof fetch;
  getCookieString?: () => string;
  getOrigin?: () => string;
}

/**
 * Extracts the numeric Bevy event ID from a GDG dashboard URL pathname.
 */
export function extractEventIdFromPath(pathname: string): number | null {
  const match = pathname.match(/\/events\/(\d+)/);
  return match ? Number(match[1]) : null;
}

export function extractCsrfToken(cookieString: string): string {
  const match = cookieString.match(/(?:^|;\s*)csrftoken=([^;]+)/);
  return match?.[1] ?? '';
}

export function toBadgeAttendee(record: BevyAttendeeRecord): BadgeAttendee {
  return {
    id: record.id,
    firstName: (record.first_name ?? '').trim(),
    lastName: (record.last_name ?? '').trim(),
    email: (record.email ?? '').trim() || undefined,
    ticketTitle: (record.ticket_title ?? '').trim() || undefined,
  };
}

export function formatAttendeeDisplayName(attendee: BadgeAttendee): string {
  const fullName = `${attendee.firstName} ${attendee.lastName}`.trim();
  return fullName || attendee.email || `#${attendee.id}`;
}

/**
 * Matches a scanned Bevy QR payload to an attendee record.
 *
 * Supported formats:
 * 1. Bevy confirmation email QR: `<eventId>:<attendeeId>` (e.g. `133676:3597978`)
 * 2. Ticket code with numeric attendee suffix: e.g. `GOOGA263604598` -> suffix `3604598`
 */
export function matchAttendeeCode(
  code: string,
  eventId: number,
  attendees: ReadonlyMap<number, BevyAttendeeRecord>,
): MatchAttendeeResult {
  const colonFmt = code.match(/^(\d+):(\d+)$/);
  if (colonFmt) {
    if (Number(colonFmt[1]) !== eventId) {
      return { kind: 'wrong-event', wrongEventId: colonFmt[1] };
    }
    const found = attendees.get(Number(colonFmt[2]));
    return found ? { kind: 'matched', attendee: found } : { kind: 'not-found' };
  }

  const digits = code.replace(/\D/g, '');
  if (!digits) {
    return { kind: 'not-found' };
  }

  let best: BevyAttendeeRecord | null = null;
  for (const candidate of attendees.values()) {
    const idStr = String(candidate.id);
    if (digits.endsWith(idStr) && (!best || idStr.length > String(best.id).length)) {
      best = candidate;
    }
  }

  return best ? { kind: 'matched', attendee: best } : { kind: 'not-found' };
}

export class BevyApiClient {
  private readonly fetchImpl: typeof fetch;
  private readonly getCookieString: () => string;
  private readonly getOrigin: () => string;

  constructor(deps: BevyApiDeps = {}) {
    this.fetchImpl = deps.fetchImpl ?? ((input, init) => fetch(input, init));
    this.getCookieString = deps.getCookieString ?? (() => document.cookie);
    this.getOrigin = deps.getOrigin ?? (() => location.origin);
  }

  async request<T>(path: string, opts: RequestInit = {}): Promise<T> {
    const normalizedPath = path.startsWith('http')
      ? path.replace(this.getOrigin(), '')
      : path;

    const res = await this.fetchImpl(normalizedPath, {
      credentials: 'include',
      ...opts,
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json; version=bevy.1.0',
        'X-Requested-With': 'XMLHttpRequest',
        'X-CSRFToken': extractCsrfToken(this.getCookieString()),
        ...(opts.headers ?? {}),
      },
    });

    if (!res.ok) {
      throw new Error(`${opts.method || 'GET'} ${normalizedPath} → ${res.status}`);
    }

    if (res.status === 204) {
      return null as T;
    }

    return (await res.json()) as T;
  }

  async fetchChapterId(eventId: number): Promise<string | number> {
    const ev = await this.request<BevyEventResponse>(`/api/event/${eventId}/`);
    const chapter = ev?.chapter;
    if (chapter && typeof chapter === 'object') {
      return chapter.id ?? '';
    }
    return chapter ?? '';
  }

  async fetchAllAttendees(eventId: number, chapterId: string | number): Promise<BevyAttendeeRecord[]> {
    const all: BevyAttendeeRecord[] = [];
    let url: string | null =
      `/api/attendee_search/?event=${eventId}&chapter=${chapterId}&page=1&page_size=500&search=&order_by=`;

    while (url) {
      const page: BevyAttendeeSearchResponse = await this.request<BevyAttendeeSearchResponse>(url);
      if (Array.isArray(page?.results)) {
        all.push(...page.results);
      }
      url = page?.links?.next ?? null;
    }
    return all;
  }

  async markCheckedIn(eventId: number, attendeeId: number): Promise<void> {
    await this.request<unknown>('/api/attendee/checkin/', {
      method: 'PUT',
      body: JSON.stringify({
        event: eventId,
        attendees: [{ id: attendeeId, is_checked_in: true }],
      }),
    });
  }
}

export interface CheckInCoordinatorOptions {
  eventId: number;
  apiClient: BevyApiClient;
  configManager: ConfigManager;
  printer: NiimbotPrinterController;
  now?: () => number;
}

/**
 * Coordinates Bevy attendee lookup, duplicate-scan prevention, check-in mutations,
 * and automatic Niimbot B1 badge printing.
 */
export class CheckInCoordinator {
  private readonly eventId: number;
  private readonly apiClient: BevyApiClient;
  private readonly configManager: ConfigManager;
  private readonly printer: NiimbotPrinterController;
  private readonly now: () => number;

  private chapterId: string | number | null = null;
  private attendees = new Map<number, BevyAttendeeRecord>();
  /** Monotonic set of attendee IDs confirmed checked-in during this session (guards against stale list refreshes). */
  private readonly confirmedCheckedInIds = new Set<number>();
  /** Guards against concurrent processing of the same attendee ID. */
  private readonly inFlightAttendeeIds = new Set<number>();
  /** Raw QR payload -> timestamp of last handling for cooldown deduplication. */
  private readonly lastSeenCodeAt = new Map<string, number>();
  /** Shares a single in-flight attendee refresh across concurrent callers to avoid pile-ups. */
  private loadAttendeesPromise: Promise<number> | null = null;

  constructor(options: CheckInCoordinatorOptions) {
    this.eventId = options.eventId;
    this.apiClient = options.apiClient;
    this.configManager = options.configManager;
    this.printer = options.printer;
    this.now = options.now ?? (() => Date.now());
  }

  async loadAttendees(): Promise<number> {
    if (this.loadAttendeesPromise) {
      return this.loadAttendeesPromise;
    }

    const task = (async (): Promise<number> => {
      if (this.chapterId === null) {
        this.chapterId = await this.apiClient.fetchChapterId(this.eventId);
      }

      const records = await this.apiClient.fetchAllAttendees(this.eventId, this.chapterId);
      const nextMap = new Map<number, BevyAttendeeRecord>();

      for (const record of records) {
        const isCheckedIn =
          Boolean(record.is_checked_in) || this.confirmedCheckedInIds.has(record.id);
        if (isCheckedIn) {
          this.confirmedCheckedInIds.add(record.id);
        }
        nextMap.set(record.id, {
          ...record,
          is_checked_in: isCheckedIn,
        });
      }

      this.attendees = nextMap;
      return nextMap.size;
    })();

    this.loadAttendeesPromise = task;
    try {
      return await task;
    } finally {
      if (this.loadAttendeesPromise === task) {
        this.loadAttendeesPromise = null;
      }
    }
  }

  private pruneExpiredCooldowns(now: number, cooldownMs: number): void {
    if (this.lastSeenCodeAt.size <= 64) {
      return;
    }
    for (const [seenCode, seenAt] of this.lastSeenCodeAt) {
      if (now - seenAt >= cooldownMs) {
        this.lastSeenCodeAt.delete(seenCode);
      }
    }
  }

  async handleScannedCode(rawCode: string): Promise<ScanOutcome> {
    const code = rawCode.trim();
    if (!code) {
      return { status: 'ignored-empty' };
    }

    const config = this.configManager.getEffectiveConfig();
    const timestamp = this.now();
    const previousSeen = this.lastSeenCodeAt.get(code);

    if (previousSeen !== undefined && timestamp - previousSeen < config.cooldownMs) {
      return { status: 'cooldown', code };
    }
    this.pruneExpiredCooldowns(timestamp, config.cooldownMs);
    this.lastSeenCodeAt.set(code, timestamp);

    let match = matchAttendeeCode(code, this.eventId, this.attendees);
    if (match.kind === 'not-found') {
      await this.loadAttendees().catch(() => undefined);
      match = matchAttendeeCode(code, this.eventId, this.attendees);
    }

    if (match.kind === 'not-found') {
      return { status: 'not-found', code };
    }

    if (match.kind === 'wrong-event') {
      return {
        status: 'wrong-event',
        code,
        wrongEventId: match.wrongEventId,
      };
    }

    const record = match.attendee;
    if (this.inFlightAttendeeIds.has(record.id)) {
      return { status: 'cooldown', code };
    }

    const badgeAttendee = toBadgeAttendee(record);
    const displayName = formatAttendeeDisplayName(badgeAttendee);

    // Prevent accidental duplicate check-ins & duplicate label prints when scanned twice
    if (record.is_checked_in || this.confirmedCheckedInIds.has(record.id)) {
      record.is_checked_in = true;
      this.confirmedCheckedInIds.add(record.id);
      // Update preview / Reprint target to this attendee without printing automatically
      this.printer.renderPreview(badgeAttendee, config);
      return {
        status: 'already-checked-in',
        code,
        attendee: badgeAttendee,
        displayName,
      };
    }

    this.inFlightAttendeeIds.add(record.id);
    try {
      try {
        await this.apiClient.markCheckedIn(this.eventId, record.id);
      } catch (err) {
        // Allow immediate re-scan if Bevy HTTP check-in failed
        this.lastSeenCodeAt.delete(code);
        const errorMessage = err instanceof Error ? err.message : String(err);
        return {
          status: 'checkin-error',
          code,
          attendee: badgeAttendee,
          displayName,
          errorMessage,
        };
      }

      record.is_checked_in = true;
      this.confirmedCheckedInIds.add(record.id);

      if (!config.autoPrint) {
        this.printer.renderPreview(badgeAttendee, config);
        return {
          status: 'checked-in-print-skipped',
          code,
          attendee: badgeAttendee,
          displayName,
        };
      }

      try {
        const printResult = await this.printer.printAttendeeBadge(badgeAttendee, config);
        if (printResult.mode === 'dry-run') {
          return {
            status: 'checked-in-dry-run',
            code,
            attendee: badgeAttendee,
            displayName,
            rendered: printResult.rendered,
          };
        }
        return {
          status: 'checked-in-printed',
          code,
          attendee: badgeAttendee,
          displayName,
          rendered: printResult.rendered,
        };
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : String(err);
        return {
          status: 'checked-in-print-error',
          code,
          attendee: badgeAttendee,
          displayName,
          isNotConnected: err instanceof PrinterNotConnectedError,
          errorMessage,
        };
      }
    } finally {
      this.inFlightAttendeeIds.delete(record.id);
    }
  }
}
