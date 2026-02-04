import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',  // This enables static export -> generates 'out/' folder
  images: {
    unoptimized: true,  // Required for static export (Next.js image optimization doesn't work without a custom loader in static mode)
  },
};

export default nextConfig;
