/**
 * GSAP kit (core + ScrollTrigger + SplitText). The three modules are imported statically on purpose: they then ship in
 * the same chunk wave as the page's other client code and are already downloaded and evaluated when hydration finishes,
 * so the motion layer can start the moment the page is hydrated instead of first fetching three more chunks (an extra
 * request round trip on the critical path of every page's first animation). They are plain library modules that only
 * touch `window` when a plugin is registered, which happens once, in the browser, in `loadGsap()`.
 */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

export interface GsapKit {
  gsap: typeof gsap;
  ScrollTrigger: typeof ScrollTrigger;
  SplitText: typeof SplitText;
}

const kit: GsapKit = { gsap, ScrollTrigger, SplitText };

/** Registers the plugins (GSAP ignores repeated calls) and returns the kit. Browser-only. */
export function loadGsap(): GsapKit {
  gsap.registerPlugin(ScrollTrigger, SplitText);
  // Without `load`: that refresh jumps to the top and back, and in the middle of a reveal the browser's scroll anchoring then
  // lands a few pixels off. The runner measures again by itself when the height of the page changes.
  ScrollTrigger.config({ autoRefreshEvents: "visibilitychange,resize" });
  return kit;
}
