import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://portfolio.bz-solutions.com",
      lastModified: new Date("2026-12-08"),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
