interface RateWindow {
  used: number;
  endsAt: number;
}

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const MAX_CLIENTS = 1000;

/** Open windows, oldest first: every window lasts equally long, so insertion order is also expiry order. */
const windows = new Map<string, RateWindow>();

/**
 * The address the nearest proxy saw. Vercel replaces `X-Forwarded-For`; other proxies append to it, so only the last
 * entry is out of the client's hands.
 */
function clientAddress(request: Request): string {
  const address = request.headers.get("x-forwarded-for")?.split(",").at(-1)?.trim();
  return address?.slice(0, 64) || "unknown";
}

/** The client's running window, or a new one. */
function windowFor(address: string): RateWindow {
  const now = Date.now();
  for (const [client, { endsAt }] of windows) {
    if (endsAt > now) break;
    windows.delete(client);
  }

  const running = windows.get(address);
  if (running) return running;
  // Full means many addresses at once: forgetting the oldest keeps memory bounded without refusing anyone new.
  const [oldest] = windows.keys();
  if (windows.size >= MAX_CLIENTS) windows.delete(oldest);
  const opened = { used: 0, endsAt: now + WINDOW_MS };
  windows.set(address, opened);
  return opened;
}

/**
 * Takes one of the client's 5 places per 10 minutes. Returns a function that gives the place back, or `null` when none
 * is left. Best effort: the count lives in this server instance's memory, so a real flood has to be stopped by the
 * host's firewall.
 */
export function takePlace(request: Request): (() => void) | null {
  const window = windowFor(clientAddress(request));
  if (window.used >= MAX_PER_WINDOW) return null;
  window.used += 1;
  return () => {
    window.used -= 1;
  };
}
