import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "www.salebangladesh.com",
      },
      {
        protocol: "https",
        hostname: "shop.budgetchoicebd.com",
      },
      {
        protocol: "http",
        hostname: "shop.budgetchoicebd.com",
      },
    ],
  },
};

export default nextConfig;
