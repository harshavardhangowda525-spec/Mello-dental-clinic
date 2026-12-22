import type { NextConfig } from "next";

const config: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [60, 75],
    deviceSizes: [420, 640, 828, 1080, 1440, 1920, 2400],
  },
  experimental: { optimizePackageImports: ["lucide-react", "framer-motion"] },
};

export default config;
