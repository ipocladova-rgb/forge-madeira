import type { NextConfig } from "next";

// До запуска сайт закрыт от поисковиков: каждая страница отдаёт X-Robots-Tag: noindex.
// Включить индексацию — переменная окружения ALLOW_INDEXING=true в Vercel (Production) и новый деплой.
const allowIndexing = process.env.ALLOW_INDEXING === "true";

const nextConfig: NextConfig = {
  async headers() {
    if (allowIndexing) return [];
    return [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }];
  },
  cacheComponents: true,
  images: {
    // Фото Мадейры со стока Unsplash (бесплатная лицензия), см. docs/photo-credits.md.
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com", pathname: "/photo-*", search: "?w=2400&q=80" },
    ],
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
