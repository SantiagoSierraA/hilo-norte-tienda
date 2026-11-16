import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Las imágenes de db.json vienen de placehold.co; el admin puede usar otra URL https.
    remotePatterns: [{ protocol: "https", hostname: "**" }],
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
