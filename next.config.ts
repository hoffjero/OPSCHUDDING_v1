import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Disable the dev indicator that causes params/searchParams enumeration errors
  devIndicators: false,
};

export default nextConfig;
