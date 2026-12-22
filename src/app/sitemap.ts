import type { MetadataRoute } from "next";
import { hospitalConfig } from "@/data/hospital";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about",
    "/departments",
    "/doctors",
    "/facilities",
    "/gallery",
    "/contact",
  ];

  return routes.map((route) => ({
    url: `${hospitalConfig.siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
