import type { MetadataRoute } from "next";
import { HOME_UPDATED_AT, SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: SITE_URL, lastModified: HOME_UPDATED_AT }];
}
