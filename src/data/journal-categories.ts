import type { JournalCategory, JournalCategorySlug } from "./types";

/** In filter-bar order. The slugs are the template's; the labels are Neno's journal topics. */
export const journalCategories: JournalCategory[] = [
  { slug: "brand-systems", label: "AI for business", heading: ["Notes on AI that earns its keep."] },
  { slug: "practice", label: "Marketing", heading: ["Notes on getting found."] },
  { slug: "interface", label: "Web", heading: ["Notes on websites that sell."] },
  { slug: "studio", label: "Studio", heading: ["Notes on how we work."] },
];

export function getJournalCategory(slug: string): JournalCategory | undefined {
  return journalCategories.find((category) => category.slug === slug);
}

export function journalCategoryLabel(slug: JournalCategorySlug): string {
  const category = getJournalCategory(slug);
  if (!category) throw new Error(`Unknown journal category: ${slug}`);
  return category.label;
}
