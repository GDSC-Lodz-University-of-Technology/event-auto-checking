// ==UserScript==
// @name         GDG QR Check-in (webcam)
// @namespace    bambit.gdg.checkin
// @version      0.2.0
// @description  Skanuje QR z biletu kamerką i odznacza uczestnika w Bevy (gdg.community.dev)
// @match        https://gdg.community.dev/dashboard/*/events/*
// @require      https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.min.js
// @grant        none
// ==/UserScript==

(function () {
  'use strict';

  // ---------- config ----------
  const COOLDOWN_MS = 4000;      // ten sam kod ignorowany przez X ms
  const REFRESH_MS = 60_000;     // odświeżanie listy uczestników
  const SCAN_EVERY_MS = 200;

  // ---------- helpers ----------
  const m = location.pathname.match(/\/events\/(\d+)/);
  if (!m) return;
  const EVENT_ID = Number(m[1]);

  const csrf = () =>
    (document.cookie.match(/(?:^|;\s*)csrftoken=([^;]+)/) || [])[1] || '';

  async function api(path, opts = {}) {
    const res = await fetch(path, {
      credentials: 'include',
      ...opts,
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json; version=bevy.1.0',
        'X-Requested-With': 'XMLHttpRequest',
        'X-CSRFToken': csrf(),
        ...(opts.headers || {}),
      },
    });
    if (!res.ok) throw new Error(`${opts.method || 'GET'} ${path} → ${res.status}`);
    return res.status === 204 ? null : res.json();
  }

  // ---------- attendees ----------
  let chapterId = null;
  let attendees = new Map(); // id -> attendee

  async function loadAttendees() {
    if (chapterId == null) {
      const ev = await api(`/api/event/${EVENT_ID}/`);
      chapterId = ev?.chapter?.id ?? ev?.chapter ?? '';
    }
    const map = new Map();
    let url = `/api/attendee_search/?event=${EVENT_ID}&chapter=${chapterId}&page=1&page_size=500&search=&order_by=`;
    while (url) {
      const d = await api(url.replace(location.origin, ''));
      for (const a of d.results) map.set(a.id, a);
      url = d.links?.next || null;
    }
    attendees = map;
    setStatus(`Załadowano ${map.size} uczestników`, 'info');
  }

  // QR np. "GOOGA263604598" → attendee.id 3604598.
  // Nie zakładamy stałej długości: szukamy uczestnika, którego id jest sufiksem cyfr z kodu.
  function matchAttendee(code) {
    // Format z maila Bevy: "<eventId>:<attendeeId>", np. "133676:3597978"
    const fmt = code.match(/^(\d+):(\d+)$/);
    if (fmt) {
      if (Number(fmt[1]) !== EVENT_ID) return { wrongEvent: fmt[1] };
      return attendees.get(Number(fmt[2])) || null;
    }
    const digits = code.replace(/\D/g, '');
    if (!digits) return null;
    let best = null;
    for (const a of attendees.values()) {
      const id = String(a.id);
      if (digits.endsWith(id) && (!best || id.length > String(best.id).length)) best = a;
    }
    return best;
  }

  async function checkIn(a) {
    await api('/api/attendee/checkin/', {
      method: 'PUT',
      body: JSON.stringify({ event: EVENT_ID, attendees: [{ id: a.id, is_checked_in: true }] }),
    });
    a.is_checked_in = true;
  }

  // ---------- UI ----------
  const css = `
    #gdgqr-btn{position:fixed;right:20px;bottom:20px;z-index:99999;padding:12px 18px;border-radius:10px;
      background:#1a73e8;color:#fff;font:600 15px system-ui;border:0;cursor:pointer;box-shadow:0 4px 14px #0003}
    #gdgqr{position:fixed;inset:0;z-index:99998;background:#000d;display:none;flex-direction:column;
      align-items:center;justify-content:center;gap:16px;font:16px system-ui;color:#fff}
    #gdgqr video{max-width:min(720px,92vw);max-height:60vh;border-radius:12px}
    #gdgqr-status{min-width:min(720px,92vw);padding:22px;border-radius:12px;text-align:center;font-size:26px;font-weight:700}
    #gdgqr-status.info{background:#333} #gdgqr-status.ok{background:#188038}
    #gdgqr-status.warn{background:#e37400} #gdgqr-status.err{background:#c5221f}
    #gdgqr-close{background:none;border:1px solid #fff8;color:#fff;padding:8px 14px;border-radius:8px;cursor:pointer}`;
  document.head.appendChild(Object.assign(document.createElement('style'), { textContent: css }));

  const btn = Object.assign(document.createElement('button'), { id: 'gdgqr-btn', textContent: '📷 Skaner check-in' });
  const overlay = Object.assign(document.createElement('div'), { id: 'gdgqr' });
  overlay.innerHTML = `<video playsinline muted></video><div id="gdgqr-status" class="info">Start…</div>
    <button id="gdgqr-close">Zamknij (Esc)</button>`;
  document.body.append(btn, overlay);

  const video = overlay.querySelector('video');
  const statusEl = overlay.querySelector('#gdgqr-status');
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d', { willReadFrequently: true });

  function setStatus(text, kind) { statusEl.textContent = text; statusEl.className = kind; }

  const audio = new (window.AudioContext || window.webkitAudioContext)();
  function beep(freq, ms = 150) {
    const o = audio.createOscillator(), g = audio.createGain();
    o.frequency.value = freq; o.connect(g); g.connect(audio.destination);
    o.start(); setTimeout(() => o.stop(), ms);
  }

  // ---------- scanning ----------
  let stream = null, timer = null, refreshTimer = null, busy = false;
  const lastSeen = new Map();

  async function handleCode(code) {
    const now = Date.now();
    if (now - (lastSeen.get(code) || 0) < COOLDOWN_MS) return;
    lastSeen.set(code, now);

    let a = matchAttendee(code);
    if (!a) { await loadAttendees().catch(() => {}); a = matchAttendee(code); }    if (!a) { setStatus(`❌ Nie znaleziono: ${code}`, 'err'); beep(220, 400); return; }
    if (a.wrongEvent) { setStatus(`❌ Bilet na inny event (${a.wrongEvent})`, 'err'); beep(220, 400); return; }

    const name = `${a.first_name || ''} ${a.last_name || ''}`.trim() || a.email;
    if (a.is_checked_in) { setStatus(`⚠️ ${name} — już odznaczony`, 'warn'); beep(440, 300); return; }

    try {
      await checkIn(a);
      setStatus(`✅ ${name}${a.ticket_title ? ' · ' + a.ticket_title : ''}`, 'ok');
      beep(880); setTimeout(() => beep(1320), 120);
    } catch (e) {
      setStatus(`❌ Błąd check-in: ${e.message}`, 'err'); beep(220, 400);
      lastSeen.delete(code);
    }
  }

  // BarcodeDetector (natywny, szybki) jeśli jest; inaczej jsQR.
  const detector = ('BarcodeDetector' in window) ? new window.BarcodeDetector({ formats: ['qr_code'] }) : null;

  async function decode() {
    // zmniejszona klatka (max 960px) = szybciej i stabilniej
    const scale = Math.min(1, 960 / video.videoWidth);
    canvas.width = Math.round(video.videoWidth * scale);
    canvas.height = Math.round(video.videoHeight * scale);
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const img = ctx.getImageData(0, 0, canvas.width, canvas.height);

    // 'attemptBoth' — łapie też odwrócone QR (ciemny tryb maila: białe na czarnym)
    const qr = window.jsQR(img.data, img.width, img.height, { inversionAttempts: 'attemptBoth' });
    if (qr?.data) return qr.data;

    if (detector) {
      try {
        const r = await detector.detect(canvas);
        if (r[0]?.rawValue) return r[0].rawValue;
        // ręczna inwersja dla BarcodeDetectora
        const d = img.data;
        for (let i = 0; i < d.length; i += 4) { d[i] = 255 - d[i]; d[i + 1] = 255 - d[i + 1]; d[i + 2] = 255 - d[i + 2]; }
        ctx.putImageData(img, 0, 0);
        const r2 = await detector.detect(canvas);
        if (r2[0]?.rawValue) return r2[0].rawValue;
      } catch (_) {}
    }
    return null;
  }

  async function tick() {
    if (busy || video.readyState < 2) return;
    busy = true;
    try {
      const data = await decode();
      if (data) {
        console.log('[gdgqr] odczytano:', data);
        await handleCode(data.trim());
      }
    } finally { busy = false; }
  }

  async function open() {
    overlay.style.display = 'flex';
    audio.resume();
    setStatus('Ładuję listę uczestników…', 'info');
    try {
      await loadAttendees();
      stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: 1280, height: 720 } });
      video.srcObject = stream; await video.play();
      setStatus(`Gotowe — pokaż QR (${attendees.size} os.)`, 'info');
      timer = setInterval(tick, SCAN_EVERY_MS);
      refreshTimer = setInterval(() => loadAttendees().catch(() => {}), REFRESH_MS);
    } catch (e) { setStatus(`❌ ${e.message}`, 'err'); }
  }

  function close() {
    clearInterval(timer); clearInterval(refreshTimer);
    stream?.getTracks().forEach(t => t.stop()); stream = null;
    overlay.style.display = 'none';
  }

  btn.onclick = open;
  overlay.querySelector('#gdgqr-close').onclick = close;
  document.addEventListener('keydown', e => e.key === 'Escape' && close());
})();