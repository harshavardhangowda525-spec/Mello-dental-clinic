import type { MetadataRoute } from "next";
import { siteUrl } from "@/config/clinic";

/* The preview is kept out of search by its noindex tag, which crawlers must be able to read. */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${siteUrl}/sitemap.xml` };
}
