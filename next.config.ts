import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Tailwind v4 / lightningcss uses native `.node` bindings; Turbopack must not bundle them.
  serverExternalPackages: [
    "lightningcss",
    "lightningcss-win32-x64-msvc",
    "@tailwindcss/node",
    "@tailwindcss/postcss",
  ],

  // Enable HTTP gzip/brotli compression for all responses
  compress: true,

  // Tree-shake lucide-react icons and motion internals — smaller JS bundles = faster parse
  experimental: {
    optimizePackageImports: ["lucide-react", "motion"],
  },

  // Long cache for the big static files in /public (video, photos, fonts). Next sends max-age=0 for them by default, so the 0.9 MB video was re-downloaded on every visit.
  async headers() {
    const longCache = [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }];
    return [
      { source: "/:path*.(mp4|webp|jpg|jpeg|png|woff2)", headers: longCache },
    ];
  },

  images: {
    // Serve modern AVIF first, WebP as fallback — 30–50% smaller than JPEG/PNG
    formats: ["image/avif", "image/webp"],
    // Cache optimised images for 7 days on Vercel edge
    minimumCacheTTL: 604800,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;

