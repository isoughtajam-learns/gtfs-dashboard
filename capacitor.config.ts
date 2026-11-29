import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.irltransit.app',
  appName: 'IRL Transit',
  webDir: 'dist',
  // No server.url - web assets are bundled into the native binary at `cap
  // sync` time rather than loaded from a remote server. See src/apiBase.ts
  // for how the app still reaches the real API despite the WebView's
  // bundled-asset origin not being the backend's origin.
  server: {
    // Default ('capacitor') serves bundled content from capacitor://localhost,
    // a non-https custom scheme - WebKit doesn't reliably treat that as a
    // secure context, so the SameSite=None;Secure session cookie from login
    // wasn't being persisted/resent on later cross-origin API calls (saving
    // a station came back 401 even right after a successful login). 'https'
    // serves the same bundled content from https://localhost instead, which
    // WebKit does treat as secure. Must match CORS_EXTRA_ORIGINS in the
    // backend's .env.prod.
    iosScheme: "https",
  },
  plugins: {
    Keyboard: {
      // Default ('native') has WKWebView resize the viewport itself when
      // the keyboard shows, which on this app scrolls the page up by
      // roughly the safe-area-inset-top amount to compensate - uncovering
      // the header from under the status bar/notch until something else
      // (e.g. navigating) forces a relayout. 'none' leaves the viewport
      // alone; the keyboard just overlays the bottom of the screen.
      resize: "none",
    },
  },
};

export default config;
