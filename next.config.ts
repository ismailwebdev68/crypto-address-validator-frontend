import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  // Optional: Optimize images for static export if needed (unoptimized: true is default for export usually, but explicit is good)
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
