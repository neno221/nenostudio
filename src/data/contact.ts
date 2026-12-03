/** A direct line to the studio, shown as a cell under the contact heading. */
interface DirectContact {
  label: string;
  value: string;
  href: string;
  /** Draws the divider between neighbouring cells. */
  ruled?: boolean;
}

export const directContacts: DirectContact[] = [
  // Placeholders until the real phone number and inbox are confirmed.
  { label: "Phone", value: "+357 00 000 000", href: "tel:+35700000000" },
  { label: "Email", value: "hello@neno.studio", href: "mailto:hello@neno.studio", ruled: true },
];

/** Keys of the JSON payload the enquiry form sends to `/api/contact`. */
export type EnquiryKey = "name" | "email" | "phone" | "message";

export interface EnquiryField {
  key: EnquiryKey;
  /** Form control name. */
  name: string;
  id: string;
  label: string;
  control: "input" | "textarea";
  type?: "text" | "email" | "tel";
  required: boolean;
  maxLength: number;
  /** Spans the whole form row. */
  full?: boolean;
}

export const enquiryFields: EnquiryField[] = [
  { key: "name", name: "field", id: "name", label: "Your name", control: "input", type: "text", required: true, maxLength: 256, full: true },
  { key: "email", name: "field-2", id: "email", label: "Your email", control: "input", type: "email", required: true, maxLength: 256 },
  { key: "phone", name: "field-3", id: "phone", label: "Your phone", control: "input", type: "tel", required: false, maxLength: 256 },
  { key: "message", name: "field-4", id: "message", label: "What's not working right now?", control: "textarea", required: true, maxLength: 5000, full: true },
];

/** Feedback shown in place of the form once a submission has been handled. */
export const enquiryMessages = {
  done: "Got it. Thanks for getting in touch. We'll be back to you soon.",
  fail: "That didn't send. Sorry about that. Please try again in a moment.",
} as const;
