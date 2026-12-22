import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";
const isPreview = process.env.VERCEL_ENV === "preview";

/** Sources only Vercel's preview toolbar needs: https://vercel.com/docs/vercel-toolbar/managing-toolbar */
const toolbar = (...sources: string[]) => (isPreview ? sources : []);

/**
 * Inline scripts and styles stay allowed: a nonce would make every page dynamic. So this does not stop injected inline
 * code; it does block foreign scripts, plugins, `<base>` tricks and forms that post elsewhere.
 * Anything loaded from another host (analytics, embeds) has to be listed here.
 */
const contentSecurityPolicy = {
  "default-src": ["'self'"],
  // React needs eval in development, and hot reloading a WebSocket.
  "script-src": ["'self'", "'unsafe-inline'", ...(isDev ? ["'unsafe-eval'"] : []), ...toolbar("https://vercel.live")],
  "style-src": ["'self'", "'unsafe-inline'", ...toolbar("https://vercel.live")],
  "img-src": ["'self'", "data:", "blob:", ...toolbar("https://vercel.live", "https://vercel.com")],
  "font-src": ["'self'", ...toolbar("https://vercel.live", "https://assets.vercel.com")],
  "media-src": ["'self'"],
  "connect-src": ["'self'", ...(isDev ? ["ws:"] : []), ...toolbar("https://vercel.live", "wss://ws-us3.pusher.com")],
  "frame-src": ["'self'", ...toolbar("https://vercel.live")],
  "object-src": ["'none'"],
  "base-uri": ["'self'"],
  "form-action": ["'self'"],
  "frame-ancestors": ["'self'"],
};

/**
 * Response headers that are safe for every page and asset.
 * `Strict-Transport-Security` is left to the host that terminates TLS.
 */
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  {
    key: "Content-Security-Policy",
    value: Object.entries(contentSecurityPolicy)
      .map(([directive, sources]) => `${directive} ${sources.join(" ")}`)
      .join("; "),
  },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  // Lets parallel tooling build into its own directory without clobbering the dev server's .next
  distDir: process.env.NEXT_DIST_DIR || ".next",
  // No dev overlay badge polluting screenshots
  devIndicators: false,
  poweredByHeader: false,
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      {
        // Not `immutable`: the file names are not content hashes, so new artwork should get new names.
        source: "/assets/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=2592000" }],
      },
    ];
  },
  // Next answers any direct visit to a route called /404 with status 404, so the
  // custom 404 page lives at /error-404 internally and is served at /404 with status 200.
  async rewrites() {
    return { beforeFiles: [{ source: "/404", destination: "/error-404" }] };
  },
  async redirects() {
    return [{ source: "/error-404", destination: "/404", permanent: true }];
  },
};

export default nextConfig;
