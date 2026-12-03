import type { WorkSlug } from "./types";

/** One row of the outcome list. */
interface CaseOutcomeRow {
  label: string;
  text: string;
  /** Headline figure shown beside the text. */
  metric: string;
}

/** Long-form content of a case study page; the card-level fields (client, year, category) live in `work.ts`. */
export interface CaseStudy {
  /** Middle part of the hero caption (`Category · discipline · year`). */
  discipline: string;
  /** Project name shown in the hero. */
  title: string;
  hero: string;
  brief: {
    text: string;
    /** One wide frame on its own row, then a narrow and a wide frame side by side. */
    gallery: { wide: string; pair: [narrow: string, wide: string] };
  };
  outcome: {
    image: string;
    title: string;
    intro: string;
    rows: CaseOutcomeRow[];
  };
  quote: {
    image: string;
    /** Time frame shown at the top right of the quote. */
    when: string;
    text: string;
    name: string;
    role: string;
    avatar: string;
  };
}

export const caseStudies: Record<WorkSlug, CaseStudy> = {
  aurel: {
    discipline: "Lorem ipsum",
    title: "Client 01",
    hero: "/assets/meta/meta-61412eec.avif",
    brief: {
      text: "Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute.",
      gallery: {
        wide: "/assets/images/image-cf5f2291.avif",
        pair: ["/assets/images/image-045c83a7.avif", "/assets/images/image-2292ee63.avif"],
      },
    },
    outcome: {
      image: "/assets/images/image-1d99e0c3.avif",
      title: "What it changed.",
      intro: "Irure dolor in reprehenderit in voluptate velit esse cillum dolore.",
      rows: [
        { label: "Lorem", text: "Eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident.", metric: "+00%" },
        { label: "Ipsum", text: "Sunt in culpa qui officia deserunt mollit anim id est laborum lorem ipsum dolor sit amet.", metric: "00 wks" },
        { label: "Dolor", text: "Consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.", metric: "00" },
        { label: "Amet", text: "Ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip.", metric: "0 yrs" },
      ],
    },
    quote: {
      image: "/assets/images/image-5a4766b2.avif",
      when: "Ex ea commodo consequat duis",
      text: "Aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur.",
      name: "Lorem Ipsum",
      role: "Lorem ipsum, Client 01",
      avatar: "/assets/images/image-85758aec.avif",
    },
  },
  fold: {
    discipline: "Lorem ipsum",
    title: "Client 02",
    hero: "/assets/meta/meta-e965d4f8.avif",
    brief: {
      text: "Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure.",
      gallery: {
        wide: "/assets/images/image-1017fe04.avif",
        pair: ["/assets/images/image-47b2678e.avif", "/assets/images/image-eda5ec5b.avif"],
      },
    },
    outcome: {
      image: "/assets/images/image-5135ba69.avif",
      title: "What it changed.",
      intro: "Dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla.",
      rows: [
        { label: "Lorem", text: "Pariatur excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt mollit.", metric: "+00%" },
        { label: "Ipsum", text: "Anim id est laborum lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor.", metric: "00 wks" },
        { label: "Dolor", text: "Incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco.", metric: "00" },
        { label: "Amet", text: "Laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor in reprehenderit in voluptate.", metric: "0 yrs" },
      ],
    },
    quote: {
      image: "/assets/images/image-c1ca6057.avif",
      when: "Velit esse cillum dolore",
      text: "Eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt mollit anim id est.",
      name: "Lorem Ipsum",
      role: "Lorem ipsum, Client 02",
      avatar: "/assets/images/image-e70fd08d.avif",
    },
  },
  "halcyon-films": {
    discipline: "Lorem ipsum",
    title: "Client 03",
    hero: "/assets/meta/meta-f0b5e3d2.avif",
    brief: {
      text: "Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor in reprehenderit in voluptate.",
      gallery: {
        wide: "/assets/images/image-d93486cd.avif",
        pair: ["/assets/images/image-a4b5cdb6.avif", "/assets/images/image-bb927105.avif"],
      },
    },
    outcome: {
      image: "/assets/images/image-bad88490.avif",
      title: "What it changed.",
      intro: "Velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat.",
      rows: [
        { label: "Lorem", text: "Cupidatat non proident sunt in culpa qui officia deserunt mollit anim id est laborum lorem ipsum dolor sit amet.", metric: "+00%" },
        { label: "Ipsum", text: "Consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam.", metric: "00 wks" },
        { label: "Dolor", text: "Quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor in.", metric: "00" },
        { label: "Amet", text: "Reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat.", metric: "0 yrs" },
      ],
    },
    quote: {
      image: "/assets/images/image-deb8c821.avif",
      when: "Non proident sunt in culpa",
      text: "Qui officia deserunt mollit anim id est laborum lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore.",
      name: "Lorem Ipsum",
      role: "Lorem ipsum, Client 03",
      avatar: "/assets/images/image-cd09cf05.avif",
    },
  },
  kin: {
    discipline: "Lorem ipsum",
    title: "Client 04",
    hero: "/assets/meta/meta-538f3946.avif",
    brief: {
      text: "Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute.",
      gallery: {
        wide: "/assets/images/image-24bde830.avif",
        pair: ["/assets/images/image-f9484a5b.avif", "/assets/images/image-4970a0aa.avif"],
      },
    },
    outcome: {
      image: "/assets/images/image-b4256e67.avif",
      title: "What it changed.",
      intro: "Irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat.",
      rows: [
        { label: "Lorem", text: "Nulla pariatur excepteur sint occaecat cupidatat non proident sunt in culpa qui officia.", metric: "+00%" },
        { label: "Ipsum", text: "Deserunt mollit anim id est laborum lorem ipsum dolor sit amet consectetur.", metric: "00 wks" },
        { label: "Dolor", text: "Adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim.", metric: "00" },
        { label: "Amet", text: "Ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip.", metric: "0 yrs" },
      ],
    },
    quote: {
      image: "/assets/images/image-b70b83dd.avif",
      when: "Ex ea commodo consequat duis",
      text: "Aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat non.",
      name: "Lorem Ipsum",
      role: "Lorem ipsum, Client 04",
      avatar: "/assets/images/image-1175007c.avif",
    },
  },
  luma: {
    discipline: "Lorem ipsum",
    title: "Client 05",
    hero: "/assets/meta/meta-478022c9.avif",
    brief: {
      text: "Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis.",
      gallery: {
        wide: "/assets/images/image-9c475a9a.avif",
        pair: ["/assets/images/image-13576357.avif", "/assets/images/image-997a641b.avif"],
      },
    },
    outcome: {
      image: "/assets/images/image-b233fa7b.avif",
      title: "What it changed.",
      intro: "Aute irure dolor in reprehenderit in voluptate.",
      rows: [
        { label: "Lorem", text: "Velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat non.", metric: "+00%" },
        { label: "Ipsum", text: "Proident sunt in culpa qui officia deserunt mollit anim id est laborum lorem.", metric: "00 wks" },
        { label: "Dolor", text: "Ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut.", metric: "00" },
        { label: "Amet", text: "Labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco.", metric: "0 yrs" },
      ],
    },
    quote: {
      image: "/assets/images/image-aff4003f.avif",
      when: "Laboris nisi ut aliquip",
      text: "Ex ea commodo consequat duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.",
      name: "Lorem Ipsum",
      role: "Lorem ipsum, Client 05",
      avatar: "/assets/images/image-9b2a1cf1.avif",
    },
  },
  meridian: {
    discipline: "Lorem ipsum",
    title: "Client 06",
    hero: "/assets/meta/meta-e9415c72.avif",
    brief: {
      text: "Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo.",
      gallery: {
        wide: "/assets/images/image-e9395297.avif",
        pair: ["/assets/images/image-d1d9a2b8.avif", "/assets/images/image-71d7d03a.avif"],
      },
    },
    outcome: {
      image: "/assets/images/image-067c04a4.avif",
      title: "What it changed.",
      intro: "Consequat duis aute irure dolor in reprehenderit.",
      rows: [
        { label: "Lorem", text: "In voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint.", metric: "+00%" },
        { label: "Ipsum", text: "Occaecat cupidatat non proident sunt in culpa qui officia deserunt mollit anim id est.", metric: "00 wks" },
        { label: "Dolor", text: "Laborum lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor.", metric: "00" },
        { label: "Amet", text: "Incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud.", metric: "0 yrs" },
      ],
    },
    quote: {
      image: "/assets/images/image-1c5b6f4e.avif",
      when: "Exercitation ullamco laboris",
      text: "Nisi ut aliquip ex ea commodo consequat duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat.",
      name: "Lorem Ipsum",
      role: "Lorem ipsum, Client 06",
      avatar: "/assets/images/image-febd0a22.avif",
    },
  },
  northwind: {
    discipline: "Lorem ipsum",
    title: "Client 07",
    hero: "/assets/meta/meta-50be8749.avif",
    brief: {
      text: "Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor in.",
      gallery: {
        wide: "/assets/images/image-95847180.avif",
        pair: ["/assets/images/image-53064a0d.avif", "/assets/images/image-fe10fced.avif"],
      },
    },
    outcome: {
      image: "/assets/images/image-61966fab.avif",
      title: "What it changed.",
      intro: "Reprehenderit in voluptate velit esse cillum dolore eu fugiat.",
      rows: [
        { label: "Lorem", text: "Nulla pariatur excepteur sint occaecat cupidatat non proident sunt in culpa qui officia.", metric: "+00%" },
        { label: "Ipsum", text: "Deserunt mollit anim id est laborum lorem ipsum dolor sit amet consectetur adipiscing.", metric: "00 wks" },
        { label: "Dolor", text: "Elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam.", metric: "00" },
        { label: "Amet", text: "Quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute.", metric: "0 yrs" },
      ],
    },
    quote: {
      image: "/assets/images/image-59c5eef2.avif",
      when: "Irure dolor in",
      text: "Reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident.",
      name: "Lorem Ipsum",
      role: "Lorem ipsum, Client 07",
      avatar: "/assets/images/image-4de5518f.avif",
    },
  },
  sable: {
    discipline: "Lorem ipsum",
    title: "Client 08",
    hero: "/assets/meta/meta-19291b79.avif",
    brief: {
      text: "Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute.",
      gallery: {
        wide: "/assets/images/image-49fd5803.avif",
        pair: ["/assets/images/image-e1a83948.avif", "/assets/images/image-5eb076c5.avif"],
      },
    },
    outcome: {
      image: "/assets/images/image-da635575.avif",
      title: "What it changed.",
      intro: "Irure dolor in reprehenderit in voluptate velit.",
      rows: [
        { label: "Lorem", text: "Esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt.", metric: "+00%" },
        { label: "Ipsum", text: "In culpa qui officia deserunt mollit anim id est laborum lorem ipsum dolor sit amet.", metric: "00 wks" },
        { label: "Dolor", text: "Consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna.", metric: "00" },
        { label: "Amet", text: "Aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip.", metric: "0 yrs" },
      ],
    },
    quote: {
      image: "/assets/images/image-0882e5b8.avif",
      when: "Ex ea commodo consequat",
      text: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat non.",
      name: "Lorem Ipsum",
      role: "Lorem ipsum, Client 08",
      avatar: "/assets/images/image-e7b1666d.avif",
    },
  },
};
