"use client";

import type { ComponentProps } from "react";

/**
 * Main image at the top of a page: loaded at once and with high priority, unlike every other image.
 *
 * A client component on purpose. For an eager image in a server component React adds a preload to the page's payload, so
 * prefetching a link would already download the hero of the page behind it.
 */
export function HeroImage(props: Pick<ComponentProps<"img">, "src" | "srcSet" | "sizes">) {
  return <img {...props} fetchPriority="high" alt="" className="image-cover" />;
}
