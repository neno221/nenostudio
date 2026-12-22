import { BodyTooLargeError, hasContentType, isSameOrigin, readBodyText, seeOther } from "@/lib/http";
import { takePlace } from "@/lib/rate-limit";
import { decodeForm, parseEnquiry, type Enquiry } from "./enquiry";

/** Room for the four capped fields (the message alone is up to 5000 characters) plus JSON escaping. */
const MAX_JSON_BYTES = 32 * 1024;
/** Percent-encoding takes up to nine bytes per character. */
const MAX_FORM_BYTES = 64 * 1024;
const WEBHOOK_TIMEOUT_MS = 10_000;

const succeed = () => Response.json({ ok: true });
const fail = (error: string, status: number) => Response.json({ ok: false, error }, { status });

/** Names the kind of failure without the error's message, which can quote the webhook URL and the secret in it. */
function describe(error: unknown): string {
  if (!(error instanceof Error)) return "unknown error";
  const { cause } = error;
  return cause instanceof Error && "code" in cause ? `${error.name} ${cause.code}` : error.name;
}

async function deliver(enquiry: Enquiry, webhookUrl: string): Promise<boolean> {
  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(enquiry),
      // Following a 301 or 302 would drop the body and take the landing page's 200 for a delivery.
      redirect: "manual",
      signal: AbortSignal.timeout(WEBHOOK_TIMEOUT_MS),
    });
    if (!response.ok) console.error(`[contact] enquiry not delivered: the webhook answered ${response.status}`);
    return response.ok;
  } catch (error) {
    console.error(`[contact] enquiry not delivered: ${describe(error)}`);
    return false;
  }
}

/** Reads, checks and forwards one enquiry. Nothing the visitor typed may reach the log. */
async function receive(request: Request, maxBytes: number, decode: (body: string) => unknown): Promise<Response> {
  let payload: unknown = null;
  try {
    payload = decode(await readBodyText(request, maxBytes));
  } catch (error) {
    if (error instanceof BodyTooLargeError) return fail("The enquiry is too large.", 413);
  }

  const result = parseEnquiry(payload);
  if (!result.ok) return fail(result.error, 400);
  if (result.trapped) {
    console.warn("[contact] enquiry dropped: the hidden field was filled in");
    return succeed();
  }

  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
  if (!webhookUrl) {
    console.error("[contact] enquiry not delivered: CONTACT_WEBHOOK_URL is not set");
    return process.env.NODE_ENV === "production" ? fail("The enquiry could not be delivered.", 503) : succeed();
  }

  // Only delivered enquiries use up a place, so correcting a field or retrying after a failure never locks a visitor
  // out. The place is taken before the delivery so that parallel requests cannot slip past the limit.
  const giveBack = takePlace(request);
  if (!giveBack) {
    console.warn("[contact] enquiry refused: too many from one address");
    return fail("Too many enquiries. Please try again later.", 429);
  }
  if (await deliver(result.enquiry, webhookUrl)) return succeed();
  giveBack();
  return fail("The enquiry could not be delivered.", 502);
}

/**
 * Receives the enquiry form, as JSON (`{ name, email, phone, message }`) from its script or as a native form post when
 * the script did not run.
 *
 * Environment:
 * - `CONTACT_WEBHOOK_URL`: every valid enquiry is forwarded there as a JSON POST. Without it production answers `503`;
 *   development acknowledges the enquiry and discards it.
 *
 * JSON responses: `200 { ok: true }`; `400` for an invalid payload; `413` for a body that is too large; `429` after five
 * delivered enquiries in ten minutes from one address; `502` when the webhook could not be reached or rejected the
 * enquiry. Every error answers `{ ok: false, error }`. A native post gets `303` back to the form, where the fragment
 * reveals the note for the outcome.
 *
 * Other sites cannot post here: a native post must come from this origin (`403`), a cross-site JSON post fails the
 * browser's preflight, and any other content type is refused (`415`).
 */
export async function POST(request: Request) {
  if (hasContentType(request, "application/json")) return receive(request, MAX_JSON_BYTES, JSON.parse);
  if (!hasContentType(request, "application/x-www-form-urlencoded")) return fail("Send the enquiry as application/json.", 415);
  if (!isSameOrigin(request)) return fail("Send the enquiry from the contact page.", 403);

  const { ok } = await receive(request, MAX_FORM_BYTES, decodeForm);
  return seeOther(`/contact-us#${ok ? "enquiry-sent" : "enquiry-failed"}`);
}
