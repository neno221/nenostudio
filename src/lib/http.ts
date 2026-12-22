/** Helpers shared by the route handlers under `src/app/api`. */

/** Marker for a request body that is larger than the handler accepts. */
export class BodyTooLargeError extends Error {
  constructor(readonly limit: number) {
    super(`Request body exceeds ${limit} bytes`);
  }
}

/**
 * Reads the request body as text, refusing anything longer than `limit` bytes.
 * The `Content-Length` header is checked first, then the stream is counted so a missing or false header cannot get
 * around the limit. Throws `BodyTooLargeError`.
 */
export async function readBodyText(request: Request, limit: number): Promise<string> {
  const declared = Number(request.headers.get("content-length"));
  if (declared > limit) throw new BodyTooLargeError(limit);
  if (!request.body) return "";

  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let received = 0;
  let text = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    received += value.byteLength;
    if (received > limit) {
      await reader.cancel();
      throw new BodyTooLargeError(limit);
    }
    text += decoder.decode(value, { stream: true });
  }
  return text + decoder.decode();
}

/** `true` when the request's `Content-Type` is the given media type, whatever its parameters (`; charset=utf-8`). */
export function hasContentType(request: Request, mediaType: string): boolean {
  const header = request.headers.get("content-type") ?? "";
  return header.split(";")[0].trim().toLowerCase() === mediaType;
}

/**
 * `true` when a browser says the request comes from a page of this site. A missing or opaque (`null`) origin does not
 * count. A proxy may have moved the public host to `X-Forwarded-Host`; a form on another site can set neither header.
 */
export function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin") ?? "";
  if (!URL.canParse(origin)) return false;
  const { host } = new URL(origin);
  return host === request.headers.get("host") || host === request.headers.get("x-forwarded-host");
}

/** A `303` to a path of this site, for the browser to load with `GET` after a native form post. */
export function seeOther(path: string): Response {
  return new Response(null, { status: 303, headers: { Location: path } });
}
