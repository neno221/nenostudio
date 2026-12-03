import type { Testimonial, TestimonialScore } from "./types";

export const testimonialScore: TestimonialScore = {
  value: "0.0",
  max: "/5",
  text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod.",
  faces: [
    "/assets/images/image-444d71aa.avif",
    "/assets/images/image-3b42bdf9.avif",
    "/assets/images/image-c6be4925.avif",
    "/assets/images/image-d2914b57.avif",
  ],
  facesLabel: "Lorem ipsum dolor sit amet",
};

export const testimonials: Testimonial[] = [
  {
    avatar: "/assets/images/image-f6f99334.avif",
    name: "Lorem Ipsum",
    role: "Dolor sit amet",
    quote: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut.",
  },
  {
    avatar: "/assets/images/image-3b42bdf9.avif",
    name: "Dolor Sit",
    role: "Consectetur elit",
    quote: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip.",
    alternate: true,
  },
  {
    avatar: "/assets/images/image-d2914b57.avif",
    name: "Amet Elit",
    role: "Sed do eiusmod",
    quote: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat.",
  },
];
