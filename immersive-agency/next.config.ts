import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/immersive-agency",
  assetPrefix: "/immersive-agency",
  trailingSlash: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
      },
    },
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "plus.unsplash.com" },
    ],
  },
};

export default nextConfig;
