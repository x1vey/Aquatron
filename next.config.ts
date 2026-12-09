import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "aquatronirrigation.com" },
      { protocol: "https", hostname: "lawnsprinklers.net" },
    ],
  },
};

export default nextConfig;
