import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  // exifr lazy-loads node:zlib for compressed PNG metadata; bundled, that import fails silently.
  serverExternalPackages: ["exifr"],
  partialPrefetching: true,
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
