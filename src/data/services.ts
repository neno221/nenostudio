import { bracket } from "@/lib/text";
import type { Service } from "./types";

export const services: Service[] = [
  {
    tag: bracket("001", 5),
    glyph: "/assets/images/image-a6a4dd94.svg",
    label: "Development",
    text: "Fast websites, apps, shops and branded games people actually play.",
  },
  {
    tag: bracket("002", 5),
    glyph: "/assets/images/image-7163a142.svg",
    label: "Marketing",
    text: "SEO, ads, social and email, plus GEO so ChatGPT recommends you.",
  },
  {
    tag: bracket("003", 5, 4),
    glyph: "/assets/images/image-b6627b5f.svg",
    label: "AI services",
    text: "Chatbots and agents that answer, book and follow up while you sleep.",
  },
  {
    tag: bracket("004", 5, 4),
    glyph: "/assets/images/image-7163a142.svg",
    label: "Creative",
    text: "Branding, copy, video and design. Made at AI speed, with human taste.",
  },
];
