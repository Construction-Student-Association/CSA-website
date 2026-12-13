import type { NextConfig } from "next";

const nextConfig = {
  /* config options here */
  experimental: {
    // Written by `next dev` for agent feedback; not yet in published NextConfig types.
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
} satisfies NextConfig & {
  experimental?: NextConfig["experimental"] & { agentFeedback?: boolean };
};

export default nextConfig;
