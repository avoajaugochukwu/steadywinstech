import type { MetadataRoute } from "next";
import { HOME_UPDATED_AT, SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/privacy", "/terms"].map((path) => ({ url: `${SITE_URL}${path}`, lastModified: HOME_UPDATED_AT }));
}
