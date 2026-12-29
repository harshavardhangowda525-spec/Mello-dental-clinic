import type { MetadataRoute } from "next";
import { clinic } from "@/config/clinic";
export const dynamic = "force-static";
// Crawling stays allowed so that search engines can read the noindex tag.
export default (): MetadataRoute.Robots => ({ rules: { userAgent: "*", allow: "/" }, ...(clinic.approved && { sitemap: `${clinic.siteUrl}/sitemap.xml` }) });
