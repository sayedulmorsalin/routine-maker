import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Optimization settings */
  compress: true,
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
  
  /* Image optimization */
  images: {
    unoptimized: true, // Disable optimization for now (Firebase storage)
  },

  /* Turbopack configuration for Next.js 16 */
  turbopack: {
    resolveAlias: {
      "@/*": "./src/*",
    },
  },
};

export default nextConfig;
