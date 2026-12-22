import type { MetadataRoute } from "next";
import { pages } from "@/data/pages";
import { publicOrigin, unlisted } from "@/lib/metadata";

/** Every indexed route. Empty without a public origin, since a sitemap needs absolute URLs. */
export default function sitemap(): MetadataRoute.Sitemap {
  if (!publicOrigin) return [];
  return Object.keys(pages)
    .filter((route) => !unlisted.has(route))
    .map((route) => ({ url: new URL(route, publicOrigin).href }));
}
