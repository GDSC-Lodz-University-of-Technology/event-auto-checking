import jsQR from 'jsqr';

interface QrWorkerRequest {
  id: number;
  buffer: ArrayBuffer;
  width: number;
  height: number;
  inversionAttempts: 'dontInvert' | 'onlyInvert' | 'attemptBoth';
}

interface QrWorkerResponse {
  id: number;
  data: string | null;
}

self.onmessage = (event: MessageEvent<QrWorkerRequest>): void => {
  const { id, buffer, width, height, inversionAttempts } = event.data;
  try {
    const clamped = new Uint8ClampedArray(buffer);
    const result = jsQR(clamped, width, height, { inversionAttempts });
    const response: QrWorkerResponse = { id, data: result?.data ?? null };
    self.postMessage(response);
  } catch {
    const response: QrWorkerResponse = { id, data: null };
    self.postMessage(response);
  }
};
