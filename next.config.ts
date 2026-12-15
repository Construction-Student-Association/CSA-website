import type { NextConfig } from "next";

const nextConfig = {
  /* config options here */
  async headers() {
    return [
      {
        source: "/construction-connections/employer/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "private, no-cache, no-store, max-age=0, must-revalidate",
          },
        ],
      },
      {
        source: "/construction-connections/student/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "private, no-cache, no-store, max-age=0, must-revalidate",
          },
        ],
      },
    ];
  },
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
