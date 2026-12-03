import type { MetadataRoute } from "next";

// Add new pages here so Google can find them.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://shed30.com", changeFrequency: "monthly", priority: 1 },
    { url: "https://shed30.com/examples", changeFrequency: "monthly", priority: 0.8 },
    { url: "https://shed30.com/site-starter", changeFrequency: "monthly", priority: 0.8 },
    { url: "https://shed30.com/privacy", changeFrequency: "yearly", priority: 0.3 },
  ];
}
