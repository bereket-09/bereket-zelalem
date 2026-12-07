import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://portfolio.bz-solutions.com/sitemap.xml",
    host: "https://portfolio.bz-solutions.com",
  };
}
