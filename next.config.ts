import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // Set for GitHub Pages project sites (/repo-name); empty locally and on a custom domain.
  basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? "",
  images: {
    unoptimized: true,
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
