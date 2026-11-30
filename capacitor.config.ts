import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.irltransit.app',
  appName: 'IRL Transit',
  webDir: 'dist',
  // No server.url - web assets are bundled into the native binary at `cap
  // sync` time rather than loaded from a remote server. See src/apiBase.ts
  // for how the app still reaches the real API despite the WebView's
  // bundled-asset origin not being the backend's origin.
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
    // Tried server.iosScheme: 'https' first, on the theory that WKWebView
    // wouldn't treat a capacitor:// page as secure enough to persist the
    // SameSite=None;Secure session cookie (saving a station came back 401
    // right after a successful login). Verified empirically (reading the
    // installed app's cookie store directly off the simulator's data
    // container) that iosScheme didn't fix this - no session cookie was
    // ever written at all, with or without it. CapacitorHttp routes fetch/
    // XHR through native URLSession instead of WKWebView's own networking
    // stack, which isn't subject to WebKit's CORS/cookie secure-context
    // rules in the first place - this is Capacitor's documented fix for
    // exactly this class of cross-origin cookie-auth problem in native
    // apps. Doesn't cover EventSource (useTripUpdateStream.ts's live feed),
    // which WKWebView still handles directly - fine, since that endpoint
    // doesn't need auth.
    CapacitorHttp: {
      enabled: true,
    },
  },
};

export default config;
