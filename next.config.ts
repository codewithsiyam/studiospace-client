import type { NextConfig } from "next";

// The browser only ever talks to THIS origin. Requests to /api/* are proxied to the Express server,
// so Better Auth cookies are first-party (no cross-site cookie problems between Vercel and Render).
const API_URL = (process.env.API_URL ?? "http://127.0.0.1:5000").replace(/\/+$/, "");

const config: NextConfig = {
  poweredByHeader: false,
  async rewrites() {
    return [
      { source: "/api/:path*", destination: `${API_URL}/api/:path*` },
      // Browsers ask for /favicon.ico on their own; serve the SVG icon instead of a 404.
      { source: "/favicon.ico", destination: "/icon.svg" },
    ];
  },
};

export default config;
