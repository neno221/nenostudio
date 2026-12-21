import type { MetadataRoute } from "next";
import { publicOrigin } from "@/lib/metadata";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: publicOrigin && new URL("/sitemap.xml", publicOrigin).href,
  };
}
