import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://shed30.com/sitemap.xml",
    host: "https://shed30.com",
  };
}
