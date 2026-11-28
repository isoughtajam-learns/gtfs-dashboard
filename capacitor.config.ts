import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.irltransit.app',
  appName: 'IRL Transit',
  webDir: 'dist'
  // No server.url - web assets are bundled into the native binary at `cap
  // sync` time rather than loaded from a remote server. See src/apiBase.ts
  // for how the app still reaches the real API despite the WebView's
  // bundled-asset origin not being the backend's origin.
};

export default config;
