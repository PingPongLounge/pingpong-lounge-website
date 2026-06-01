import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/buchen/open-game",
        destination: "/open-game",
        permanent: true,
      },
      {
        source: "/buchen/open-play",
        destination: "/open-game",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
