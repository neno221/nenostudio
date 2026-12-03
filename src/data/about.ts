import { bracket } from "@/lib/text";

/** An image with its width descriptors; `src` is the largest candidate. */
export interface ResponsiveImage {
  src: string;
  srcSet: readonly { url: string; width: number }[];
}

export interface Principle {
  /** Caption above the title, e.g. `(      Core value 01      )`. */
  label: string;
  title: string;
  text: string;
  /** Modifier class that positions the row in the sticky stack. */
  modifier?: "is-second" | "is-third" | "is-last";
}

interface TeamMember {
  name: string;
  role: string;
  photo: string;
}

interface SnapshotStat {
  label: string;
  value: string;
}

interface Award {
  title: string;
  organisation: string;
  year: string;
}

export const aboutHero = {
  image: {
    src: "/assets/images/image-ac2641e1.avif",
    srcSet: [
      { url: "/assets/images/image-4295981b.avif", width: 500 },
      { url: "/assets/images/image-84f29b5e.avif", width: 800 },
      { url: "/assets/images/image-26847edc.avif", width: 1080 },
      { url: "/assets/images/image-ac2641e1.avif", width: 1500 },
    ],
  },
  label: bracket("The studio", 6),
  heading: ["Built for", "what's next."],
} as const;

export const philosophy = {
  heading: "Our philosophy.",
  text: "The old agency model is slow and stuck in its ways. So we rebuilt it around AI: faster work, newer tools, and one team for your website, your marketing and your automation.",
  strip: [
    {
      src: "/assets/images/image-8834b751.avif",
      srcSet: [
        { url: "/assets/images/image-e93c1776.avif", width: 500 },
        { url: "/assets/images/image-894c3a08.avif", width: 800 },
        { url: "/assets/images/image-8834b751.avif", width: 1000 },
      ],
    },
    {
      src: "/assets/images/image-552a081c.avif",
      srcSet: [
        { url: "/assets/images/image-7ddbe834.avif", width: 500 },
        { url: "/assets/images/image-70766611.avif", width: 800 },
        { url: "/assets/images/image-552a081c.avif", width: 1000 },
      ],
    },
    {
      src: "/assets/images/image-45768e54.avif",
      srcSet: [
        { url: "/assets/images/image-15b2f448.avif", width: 500 },
        { url: "/assets/images/image-c2eedeba.avif", width: 800 },
        { url: "/assets/images/image-45768e54.avif", width: 1000 },
      ],
    },
  ],
} as const;

export const principles: Principle[] = [
  {
    label: bracket("Core value 01", 5, 6),
    title: "Speed is a feature.",
    text: "AI runs through every part of how we work, from the first draft to the final build. That cuts out the waiting, so you see real work sooner and get to market before the moment has passed. Fast doesn't mean rushed. It means our hours go on thinking and polish, not on jobs a machine can do in minutes.",
  },
  {
    label: bracket("Core value 02", 6),
    title: "Tomorrow's tools, today.",
    text: "The way people find a business is changing. They ask ChatGPT where to eat, which clinic to trust and which agent to call. So we build with what's coming next: modern websites, AI search, chatbots and automation. You don't have to keep up with any of it. That's our job. Yours is to look like the one who's ahead.",
    modifier: "is-second",
  },
  {
    label: bracket("Core value 03", 6),
    title: "AI lifts. People decide.",
    text: "AI gives us more ideas, more drafts and more options in less time. Then people take over. Every ad, page and video is directed, edited and signed off by a human who cares how it looks and what it says. You get the speed without the plastic, slightly-off look that everyone has learned to spot a mile away.",
    modifier: "is-third",
  },
  {
    label: bracket("Core value 04", 6),
    title: "Plain English, real results.",
    text: "You shouldn't need a glossary to talk to your agency. We explain what we're doing, and why, in words you'd use yourself. Every project is scoped and quoted up front, and we measure what you care about: calls, bookings, enquiries and hours saved. If something isn't working, we'll tell you before you have to ask.",
    modifier: "is-last",
  },
];

export const profile = {
  image: {
    src: "/assets/images/image-4fdca60e.avif",
    srcSet: [
      { url: "/assets/images/image-f68cd1ee.avif", width: 500 },
      { url: "/assets/images/image-cb5e8bd0.avif", width: 800 },
      { url: "/assets/images/image-4fdca60e.avif", width: 1000 },
    ],
  },
  heading: ["Coming soon", "Studio profile."],
  text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud.",
  cardKind: ". PDF",
  cardTitle: "Studio profile",
} as const;

export const team = {
  heading: ["The people", "behind Neno."],
  caption: bracket("Lorem ipsum dolor"),
  note: "Lorem ipsum dolor sit amet elit",
  members: [
    { name: "Lorem Ipsum", role: "Lorem ipsum dolor sit", photo: "/assets/images/image-c5add160.avif" },
    { name: "Dolor Sit", role: "Amet consectetur", photo: "/assets/images/image-f20f4ae6.avif" },
    { name: "Amet Consectetur", role: "Adipiscing elit sed", photo: "/assets/images/image-9e6d6e19.avif" },
    { name: "Adipiscing Elit", role: "Do eiusmod tempor", photo: "/assets/images/image-33267e90.avif" },
    { name: "Sed Eiusmod", role: "Incididunt ut labore", photo: "/assets/images/image-d9f82bbb.avif" },
    { name: "Tempor Incididunt", role: "Dolore magna", photo: "/assets/images/image-d984fb96.avif" },
  ] satisfies TeamMember[],
};

export const snapshot = {
  heading: "Studio snapshot.",
  action: "Lorem ipsum dolor",
  location: "AI-era digital agency, Cyprus",
  founded: "Lorem ipsum",
  years: { number: "00", unit: "Lorem" },
  stats: [
    { label: "Lorem ipsum", value: "00" },
    { label: "Dolor sit", value: "00" },
    { label: "Amet elit", value: "00" },
    { label: "Sed eiusmod", value: "00%" },
  ] satisfies SnapshotStat[],
};

export const awards = {
  heading: ["Awards for", "the work."],
  caption: "( 00 )",
  note: "Lorem ipsum dolor",
  columns: ["Award", "Organisation", "Year"],
  items: [
    { title: "Lorem ipsum dolor sit amet", organisation: "Lorem ipsum", year: "0000" },
    { title: "Consectetur adipiscing", organisation: "Dolor sit amet", year: "0000" },
    { title: "Sed do eiusmod tempor", organisation: "Consectetur elit", year: "0000" },
    { title: "Incididunt ut labore", organisation: "Sed", year: "0000" },
    { title: "Ut enim ad minim veniam quis", organisation: "Eiusmod tempor", year: "0000" },
    { title: "Duis aute irure", organisation: "Magna aliqua ut", year: "0000" },
  ] satisfies Award[],
};
