import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cache Components is left off: it disallows the `runtime` route segment
  // export, and app/api/chat/route.ts pins `runtime = "nodejs"` explicitly.

  // Ensure Vercel serverless bundles always ship the grounding files that the
  // chat route reads from disk at runtime (forward-slash globs from repo root).
  outputFileTracingIncludes: {
    "/api/*": ["./data/**/*", "./prompts/**/*"],
  },

  poweredByHeader: false,

  // Baseline security headers for every route.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
        ],
      },
    ];
  },

  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
