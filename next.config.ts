import type { NextConfig } from "next";

const isExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // `STATIC_EXPORT=1 npm run build` produces a static site in /out (any static host).
  ...(isExport ? { output: "export", trailingSlash: true, images: { unoptimized: true } } : {}),
  images: isExport ? { unoptimized: true } : { formats: ["image/avif", "image/webp"] },
};

export default nextConfig;
