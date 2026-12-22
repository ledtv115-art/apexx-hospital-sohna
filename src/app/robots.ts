import type { MetadataRoute } from "next";
import { hospitalConfig } from "@/data/hospital";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${hospitalConfig.siteUrl}/sitemap.xml`,
  };
}
