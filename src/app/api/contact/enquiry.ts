import { enquiryFields, type EnquiryKey } from "@/data/contact";

export type Enquiry = Record<EnquiryKey, string>;

type ParseResult = { ok: true; enquiry: Enquiry; trapped: boolean } | { ok: false; error: string };

/** A field visitors never see, in both the form and the JSON payload: only a bot fills it in. */
export const HONEYPOT_NAME = "field-5";

/** The rule the form's `type="email"` inputs are held to: something, an `@`, something, no whitespace. */
const EMAIL_PATTERN = /^\S+@\S+$/;

/** Turns the body of a native form post into the payload the script sends as JSON. */
export function decodeForm(body: string): Record<string, string | null> {
  const form = new URLSearchParams(body);
  // Browsers post line breaks as CRLF but count them as one character towards `maxLength`.
  const read = (name: string) => form.get(name)?.replaceAll("\r\n", "\n") ?? null;
  return Object.fromEntries([
    ...enquiryFields.map(({ key, name }) => [key, read(name)]),
    [HONEYPOT_NAME, read(HONEYPOT_NAME)],
  ]);
}

/** Validates an untrusted payload against the same field rules the form markup declares. */
export function parseEnquiry(payload: unknown): ParseResult {
  if (typeof payload !== "object" || payload === null) return { ok: false, error: "Expected a JSON object." };
  const source = payload as Record<string, unknown>;
  const enquiry = {} as Enquiry;

  for (const { key, label, control, type, required, maxLength } of enquiryFields) {
    const raw = source[key] ?? "";
    if (typeof raw !== "string") return { ok: false, error: `${label} must be text.` };
    const value = raw.trim();

    if (required && !value) return { ok: false, error: `${label} is required.` };
    if (value.length > maxLength) return { ok: false, error: `${label} is too long.` };
    // An input cannot produce a line break, and the receiver may put the value in a mail header.
    if (control === "input" && /[\r\n]/.test(value)) return { ok: false, error: `${label} must be a single line.` };
    if (type === "email" && !EMAIL_PATTERN.test(value)) return { ok: false, error: `${label} must be a valid email address.` };
    enquiry[key] = value;
  }

  return { ok: true, enquiry, trapped: Boolean(source[HONEYPOT_NAME]) };
}
