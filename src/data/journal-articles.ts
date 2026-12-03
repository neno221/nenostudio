import type { JournalSlug } from "./types";

/** Bold or italic run inside a paragraph, heading, list item or quote. */
type Inline = string | { strong: string } | { em: string };

/** Text without formatting is a plain string. */
export type RichText = string | Inline[];

export type ArticleBlock =
  | { type: "paragraph"; text: RichText }
  | { type: "heading"; level: 2 | 3; text: RichText }
  | { type: "quote"; text: RichText }
  | { type: "list"; ordered: boolean; items: RichText[] };

export interface Author {
  name: string;
  role: string;
  portrait: string;
}

/** Long-form content of a journal post; the card-level fields (title, date, category) live in `journal.ts`. */
export interface JournalArticle {
  hero: string;
  author: Author;
  body: ArticleBlock[];
}

/** One shared byline: posts are signed by the studio, not by named people. */
const studio: Author = { name: "Neno Studio", role: "The team", portrait: "/assets/images/image-9b2a1cf1.avif" };

/** The rich-text editor's spacer: an "empty" paragraph that actually holds this invisible character. */
const ZERO_WIDTH_JOINER = "‍";

export const journalArticles: Record<JournalSlug, JournalArticle> = {
  "what-a-brand-system-owes-its-engineers": {
    hero: "/assets/meta/meta-0e2e2129.avif",
    author: studio,
    body: [
      { type: "heading", level: 2, text: [{ strong: "Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore." }] },
      { type: "paragraph", text: "Labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt mollit anim id est laborum lorem." },
      { type: "paragraph", text: "Ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat." },
      { type: "quote", text: "Nulla pariatur excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt." },
      { type: "paragraph", text: "Mollit anim id est laborum lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore." },
      { type: "paragraph", text: "Velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt mollit anim id est laborum lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore." },
      { type: "paragraph", text: ZERO_WIDTH_JOINER },
    ],
  },
  "designing-in-the-browser": {
    hero: "/assets/meta/meta-1bf72ab9.avif",
    author: studio,
    body: [
      { type: "paragraph", text: "Magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat." },
      { type: "heading", level: 2, text: "Esse cillum dolore eu fugiat nulla" },
      {
        type: "list",
        ordered: false,
        items: [
          [{ strong: "Esse" }, " cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat non"],
          [{ strong: "Proident" }, " sunt in culpa qui officia deserunt mollit anim id est laborum lorem"],
          [{ strong: "Ipsum dolor" }, " sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et"],
          [{ strong: "Dolore" }, " magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip"],
        ],
      },
      { type: "paragraph", text: "Ex ea commodo consequat duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur." },
      { type: "heading", level: 2, text: "Cillum dolore eu" },
      { type: "paragraph", text: "Cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt mollit anim id est laborum lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore." },
      { type: "paragraph", text: ["Incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor in ", { em: "reprehenderit" }, " in ", { em: "voluptate velit esse cillum" }, " dolore eu fugiat nulla pariatur."] },
      { type: "quote", text: "Dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt mollit." },
      { type: "heading", level: 2, text: "Qui officia deserunt mollit" },
      { type: "paragraph", text: "Qui officia deserunt mollit anim id est laborum lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris." },
      { type: "heading", level: 3, text: "Ullamco laboris nisi" },
      { type: "paragraph", text: "Ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt mollit anim id est laborum lorem ipsum." },
      { type: "paragraph", text: "Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam." },
    ],
  },
  "inside-a-vantra-studio-week": {
    hero: "/assets/meta/meta-3f898a41.avif",
    author: studio,
    body: [
      { type: "paragraph", text: "Ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor in reprehenderit in voluptate velit esse cillum." },
      { type: "heading", level: 2, text: "In voluptate velit" },
      { type: "paragraph", text: "In voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt mollit anim id est laborum lorem ipsum dolor sit amet consectetur adipiscing elit." },
      { type: "paragraph", text: "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo." },
      { type: "heading", level: 2, text: "Nisi ut aliquip ex ea commodo" },
      { type: "paragraph", text: "Nisi ut aliquip ex ea commodo consequat duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint." },
      {
        type: "list",
        ordered: true,
        items: [
          "Nulla pariatur excepteur sint occaecat cupidatat non proident sunt",
          "In culpa qui officia deserunt mollit anim id est laborum lorem ipsum dolor",
          "Sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore",
        ],
      },
      { type: "paragraph", text: "Do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor in reprehenderit in." },
      { type: "quote", text: "Aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla." },
      { type: "heading", level: 2, text: "Pariatur excepteur sint" },
      { type: "paragraph", text: "Pariatur excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt mollit anim id est laborum lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud." },
      { type: "heading", level: 3, text: "Quis nostrud" },
      { type: "paragraph", text: "Quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt." },
      { type: "paragraph", text: "In culpa qui officia deserunt mollit anim id est laborum lorem ipsum dolor sit amet consectetur adipiscing elit sed do." },
    ],
  },
  "why-we-price-in-outcomes": {
    hero: "/assets/meta/meta-f4c9450a.avif",
    author: studio,
    body: [
      { type: "paragraph", text: "Amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor in reprehenderit in voluptate velit esse cillum." },
      { type: "heading", level: 2, text: "Cillum dolore eu fugiat nulla" },
      { type: "paragraph", text: "Cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt mollit anim id est laborum lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis." },
      { type: "paragraph", text: "Ea commodo consequat duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt mollit anim id est." },
      { type: "heading", level: 2, text: "Laborum lorem ipsum dolor sit amet" },
      { type: "paragraph", text: "Laborum lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim." },
      {
        type: "list",
        ordered: false,
        items: [
          [{ strong: "Enim ad" }, " minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo"],
          [{ strong: "Consequat" }, " duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla"],
          [{ strong: "Pariatur" }, " excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt mollit anim"],
          [{ strong: "Id est" }, " laborum lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor"],
        ],
      },
      { type: "paragraph", text: "Elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip." },
      { type: "quote", text: "Laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor in reprehenderit in voluptate." },
      { type: "heading", level: 2, text: "In voluptate velit esse" },
      { type: "paragraph", text: ["In voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt in culpa qui officia ", { em: "deserunt mollit anim" }, " id est laborum ", { em: "lorem ipsum dolor sit amet" }, " consectetur adipiscing elit sed do eiusmod tempor."] },
      { type: "paragraph", text: "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur." },
      { type: "heading", level: 3, text: "Nulla pariatur excepteur" },
      { type: "paragraph", text: "Nulla pariatur excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt mollit anim id est laborum lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo." },
    ],
  },
};
