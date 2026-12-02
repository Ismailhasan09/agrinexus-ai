import type { NextConfig } from "next";

// Round 1 build: a fully static, frontend-only prototype.
// `output: "export"` emits plain HTML/CSS/JS in `out/` — no server, no API routes.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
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
