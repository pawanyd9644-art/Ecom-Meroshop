import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "localhost",
        port: "9005",
      },
      {
        hostname: "img.lazcdn.com",
      },
      {
        hostname: "placehold.co"
      }
    ],
    unoptimized: true
  },
};

export default nextConfig;
