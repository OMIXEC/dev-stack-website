import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: process.env.NEXT_CONFIG_OUTPUT === "export" ? "export" : "standalone",
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
};

export default nextConfig;
