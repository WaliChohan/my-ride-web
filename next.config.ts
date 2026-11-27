import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep the dev watcher and production build from invalidating each other's output.
  distDir: process.env.NODE_ENV === "development" ? ".next-dev" : ".next",
  cacheComponents: true,
  partialPrefetching: true,
};

export default nextConfig;
