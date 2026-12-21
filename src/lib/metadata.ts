import type { Metadata } from "next";
import { pages } from "@/data/pages";

/** `NEXT_PUBLIC_SITE_URL`, else the production domain Vercel provides at build time. Unset on other hosts and locally. */
export const publicOrigin =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : undefined);

/** Base that turns the relative image paths of the metadata into absolute URLs. */
export const siteUrl = publicOrigin || "http://localhost:3000";

/** Routes kept out of search results. They stay crawlable, so that crawlers can read their `noindex`. */
export const unlisted: ReadonlySet<string> = new Set(["/401", "/404", "/changelog", "/licenses", "/style-guide"]);

/** Icons shared by every page; the light and dark 32px variants follow the colour scheme. */
export const icons: Metadata["icons"] = {
  icon: [
    { url: "/assets/images/image-656a7ff7.png", type: "image/png", sizes: "32x32", media: "(prefers-color-scheme: light)" },
    { url: "/assets/images/image-034d9b6e.png", type: "image/png", sizes: "32x32", media: "(prefers-color-scheme: dark)" },
    { url: "/assets/images/image-cd016cc3.png", type: "image/png", sizes: "48x48" },
    { url: "/assets/images/image-5a45645f.png", type: "image/png", sizes: "192x192" },
    { url: "/assets/images/image-2a5fb6a3.png", type: "image/png", sizes: "512x512" },
  ],
  apple: [{ url: "/assets/images/image-75e6fc21.png", sizes: "180x180" }],
};

/** Share card for an image of `pages`, with its size. */
function shareImage(src: string) {
  // LinkedIn, X, Slack and iMessage do not show AVIF, so each share image has a JPEG twin.
  const url = src.replace(/\.avif$/, ".jpg");
  // All are 16:9 except the default card.
  return { url, width: 1200, height: url.includes("meta-b631094b") ? 628 : 675 };
}

/** Title, description, indexing, Open Graph and Twitter card for a route (`/`, `/work/fold`, ...). */
export function pageMetadata(route: string): Metadata {
  const page = pages[route];
  if (!page) throw new Error(`No metadata for route ${route}`);

  return {
    title: page.title,
    description: page.description,
    // A canonical URL on the localhost fallback would be worse than none.
    ...(unlisted.has(route)
      ? { robots: { index: false, follow: true } }
      : publicOrigin && { alternates: { canonical: route } }),
    openGraph: {
      title: page.title,
      description: page.description,
      images: [shareImage(page.ogImage)],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.description,
      images: [shareImage(page.twitterImage ?? page.ogImage)],
    },
  };
}
