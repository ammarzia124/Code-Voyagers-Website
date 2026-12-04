import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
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
  async redirects() {
    return [
      { source: '/services/ai-agents', destination: '/services/ai-solutions', permanent: true },
      { source: '/services/workflow-automation', destination: '/services/ai-solutions', permanent: true },
      { source: '/services/ai-web-apps', destination: '/services/websites-web-apps', permanent: true },
      { source: '/services/ai-audit', destination: '/services/it-consulting', permanent: true },
    ]
  },
};

export default nextConfig;
