import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";

/**
 * Content-Security-Policy (production only: `next dev` needs eval for HMR).
 * 'unsafe-inline' scripts are required by Next.js without nonces. frame-src
 * lists the live apps embedded as project previews. Vercel Analytics loads
 * from this origin (/_vercel/insights), so 'self' covers it.
 */
const CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "frame-src https://statementlens.gunukim.com https://paradoxmaker.gunukim.com https://polens.gunukim.com https://page2sheet.gunukim.com",
  "frame-ancestors 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  "upgrade-insecure-requests",
].join("; ");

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
          ...(isProd ? [{ key: "Content-Security-Policy", value: CSP }] : []),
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
