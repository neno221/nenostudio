import type { Category, CategorySlug } from "./types";

/**
 * In filter-bar order. The slugs are the template's; the labels are Neno's services (Development, Marketing and AI services,
 * with Creative split into Branding, Video & motion and Design & print so no label repeats).
 */
export const categories: Category[] = [
  { slug: "brand-identity", label: "Branding", heading: ["Work that gets recognised."] },
  { slug: "digital-product", label: "Development", heading: ["Work that loads fast and sells."] },
  { slug: "content-motion", label: "Video & motion", heading: ["Work that stops the scroll."] },
  { slug: "design-systems", label: "AI services", heading: ["Work that answers back."] },
  { slug: "packaging", label: "Design & print", heading: ["Work that looks the part."] },
  { slug: "film-campaign", label: "Marketing", heading: ["Work that gets you found."] },
];

export function getCategory(slug: string): Category | undefined {
  return categories.find((category) => category.slug === slug);
}

export function categoryLabel(slug: CategorySlug): string {
  const category = getCategory(slug);
  if (!category) throw new Error(`Unknown category: ${slug}`);
  return category.label;
}
