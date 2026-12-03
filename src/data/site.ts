import { categories } from "./categories";
import type { LinkItem, NavLinkRow, NavSection } from "./types";

/** Menu rows in order: plain links and expandable sections. */
type MenuEntry = { type: "link"; row: NavLinkRow } | { type: "section"; section: NavSection };

export const menu: MenuEntry[] = [
  { type: "link", row: { label: "Home", meta: "AI-era agency", href: "/" } },
  {
    type: "section",
    section: {
      label: "About",
      meta: "Who we are",
      links: [
        { label: "The Studio", href: "/about-us" },
        { label: "Our philosophy", href: "/about-us#philosophy" },
        { label: "Core values", href: "/about-us#values" },
        { label: "Studio profile", href: "/about-us#profile" },
        { label: "The team", href: "/about-us#team" },
        { label: "By the numbers", href: "/about-us#numbers" },
        { label: "Recognition", href: "/about-us#awards" },
      ],
    },
  },
  {
    type: "section",
    section: {
      label: "Work",
      meta: "Selected projects",
      links: [
        { label: "All Work", href: "/work" },
        ...categories.map(({ slug, label }) => ({ label, href: `/categories/${slug}`, fromCollection: true })),
      ],
    },
  },
  { type: "link", row: { label: "Journal", meta: "Notes from the AI era", href: "/journal" } },
  { type: "link", row: { label: "Contact", meta: "Cyprus", href: "/contact-us" } },
];

export const menuCta: LinkItem = { label: "Free AI audit", href: "/contact-us" };

export const footerNav: LinkItem[] = [
  { label: "home", href: "/" },
  { label: "about", href: "/about-us" },
  { label: "work", href: "/work" },
  { label: "Journal", href: "/journal" },
  { label: "contact", href: "/contact-us" },
];

export const footerLinks: LinkItem[] = [
  { label: "Style Guide", href: "/style-guide" },
  { label: "Custom 404", href: "/404" },
  { label: "Licenses", href: "/licenses" },
  { label: "Custom 401", href: "/401" },
  { label: "Change Log", href: "/changelog" },
];

export const footerDescription =
  "Neno is a digital marketing agency built for the AI era. We build websites, run your marketing and put AI to work inside your business, all from one team in Cyprus.";

export const footerLocation = "Cyprus";

const DEFAULT_NAV_TITLE = "Built for the AI era";
/** The line for the not-found page (unknown URLs and `/404`), which passes it to the header (see `navTitleFor`). */
export const NOT_FOUND_NAV_TITLE = "Took a wrong turn?";

const navTitles: Record<string, string> = {
  "/about-us": "Who's behind this?",
  "/work": "Work that earns its keep",
  "/journal": "Notes from the AI era",
  "/contact-us": "What needs fixing?",
};

const navTitlesBySection: Record<string, string> = {
  work: "How it went",
  journal: "Still reading? Good.",
  categories: "Work by service",
};

/**
 * The line shown in the middle of the header bar. It does not know which paths exist (that would pull every page's
 * metadata into the client bundle), so the not-found page overrides it with `NOT_FOUND_NAV_TITLE`.
 */
export function navTitleFor(pathname: string): string {
  const [, section, child] = pathname.split("/");
  return navTitles[pathname] ?? (child ? navTitlesBySection[section] : undefined) ?? DEFAULT_NAV_TITLE;
}
