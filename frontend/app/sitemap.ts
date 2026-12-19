import type { MetadataRoute } from "next";
import { siteUrl } from "../components/Seo/site";
import { stays } from "../components/Stays/stayData";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/`, changeFrequency: "weekly", priority: 1 },
    ...stays.map((stay) => ({
      url: `${siteUrl}${stay.href}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
