import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.ultradimensions.com,",
      },
    ],
    domains: ["www.ultradimensions.com","www.lockheedmartin.com","www.northropgrumman.com"],
  },
};

export default nextConfig;
