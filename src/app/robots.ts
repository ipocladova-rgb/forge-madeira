import type { MetadataRoute } from "next";

// До запуска сайт закрыт от поисковиков. Открыть — ALLOW_INDEXING=true в Vercel и новый деплой.
export default function robots(): MetadataRoute.Robots {
  if (process.env.ALLOW_INDEXING !== "true") return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/", disallow: ["/api"] } };
}
