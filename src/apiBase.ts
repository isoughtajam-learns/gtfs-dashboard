import { Capacitor } from "@capacitor/core";

// Web: relative path, served by the same-origin nginx /api proxy (mirrored
// in dev by vite.config.ts's dev-server proxy). Native: the bundled app's
// WebView origin is https://localhost (capacitor.config.ts's server.iosScheme)
// regardless of build target, so a relative /api path would resolve there
// instead of the real backend - needs an absolute URL to the production API.
const NATIVE_API_BASE = "https://irltransit.com/api";

export const API_BASE = Capacitor.isNativePlatform() ? NATIVE_API_BASE : "/api";

// Required on every cookie-carrying mutation (POST/PATCH/DELETE) now that
// the backend's session cookie is SameSite=None in prod - that drops the
// CSRF protection SameSite=Lax used to provide for free, so the backend's
// csrf_guard() middleware (src/main.py, gtfs-realtime) requires this header
// instead. A plain cross-site <form> submission can't set a custom header,
// so its presence here is what distinguishes a real app request from a
// forged one.
export const CSRF_HEADERS = { "X-Requested-With": "XMLHttpRequest" };
