import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: "https://www.gunukim.com", changeFrequency: "monthly", priority: 1 }];
}
