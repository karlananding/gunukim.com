import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cache Components is left off: it disallows the `runtime` route segment
  // export, and app/api/chat/route.ts pins `runtime = "nodejs"` explicitly.

  // Ensure Vercel serverless bundles always ship the grounding files that the
  // chat route reads from disk at runtime (forward-slash globs from repo root).
  outputFileTracingIncludes: {
    "/api/*": ["./data/**/*", "./prompts/**/*"],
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
