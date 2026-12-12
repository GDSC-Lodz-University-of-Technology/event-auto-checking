import { defineConfig } from 'vite';
import monkey from 'vite-plugin-monkey';

export default defineConfig(({ mode }) => {
  const isReadable = mode === 'readable';

  return {
    plugins: [
      monkey({
        entry: 'src/main.ts',
        userscript: {
          name: 'GDG QR Check-in + Niimbot B1 Badge Printer',
          namespace: 'bambit.gdg.checkin',
          version: '1.0.0',
          description:
            'Skanuje QR z biletu kamerką, odznacza uczestnika w Bevy (gdg.community.dev) i automatycznie drukuje identyfikator (imię i nazwisko) na drukarce Niimbot B1.',
          match: ['https://gdg.community.dev/dashboard/*'],
          grant: [
            'unsafeWindow',
            'GM_addStyle',
            'GM_getValue',
            'GM_setValue',
            'GM_registerMenuCommand',
            'window.onurlchange',
          ],
          'run-at': 'document-idle',
        },
        build: {
          fileName: 'checkin-and-print-gdg.user.js',
        },
      }),
    ],
    build: {
      outDir: 'dist',
      emptyOutDir: true,
      target: 'es2022',
      minify: !isReadable,
    },
  };
});
