import type { MetadataRoute } from "next";
import { clinic } from "@/config/clinic";
export const dynamic = "force-static";
export default (): MetadataRoute.Sitemap => ["", "/privacy"].map((p) => ({ url: clinic.siteUrl + p }));
