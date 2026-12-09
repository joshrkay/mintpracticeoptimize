import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    // The flat-fee discovery offer was replaced by Spend Check and Playbook, which live on /services.
    return [{ source: "/discovery", destination: "/services", permanent: true }];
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
