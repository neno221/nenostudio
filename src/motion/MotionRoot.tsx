"use client";

import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef } from "react";
import { cancelAnchorScroll, installAnchors, prefersReducedMotion } from "./anchors";
import { componentRoots, runnerData } from "./data/interactions.generated";
import { whenReady } from "./engine/boot";
import { interactionIdsFor } from "./engine/route-key";
import { initMotion, type Runner } from "./engine/runner";
import { loadGsap } from "./gsap";
import { createLenis, getLenis, setLenis } from "./lenis";

declare global {
  interface Window {
    /** set by the inline script in the root layout */
    cancelMotionFallback?: () => void;
  }
}

/** Interactions that only answer to the visitor's pointer or keyboard: nothing moves by itself or because of scrolling. */
const userStartedIds = new Set(
  runnerData.interactions
    .filter(({ triggers }) => triggers.every(({ kind }) => kind === "click" || kind === "hover"))
    .map(({ id }) => id),
);

/**
 * A full page load starts with nothing focused and the next Tab going to the first focusable element of the page. On a soft
 * navigation the header and footer persist, so the link that was just clicked (or activated with the keyboard) would stay
 * focused, and even without focus the browser keeps the sequential focus navigation starting point at the clicked (or removed)
 * node: the next Tab would continue from the middle of the previous page. Drop the focus and move the starting point back to the
 * top of the document. Focus that moved into the new page (an autofocus field) stays.
 */
function resetFocusAfterNavigation() {
  const active = document.activeElement;
  if (active instanceof HTMLElement && active !== document.body) {
    if (!active.closest(".header, .footer")) return;
    active.blur();
  }
  const { body } = document;
  body.setAttribute("tabindex", "-1");
  body.focus({ preventScroll: true });
  body.removeAttribute("tabindex");
}

/**
 * Ends a smooth-scroll animation that is still running (wheel inertia, an eased jump) and forgets the old page's offsets. Left
 * alone it keeps writing its old position into the window scroll after the router has put the new page at the top, and the
 * new page would show up for a frame at the previous page's offset. (`stop()` followed by `start()` is Lenis's public way to
 * reset it.)
 */
function resetLenis() {
  const lenis = getLenis();
  if (!lenis) return;
  lenis.stop();
  lenis.start();
}

/** true once the motion layer has started in this document: every later start is a soft (client-side) navigation */
let booted = false;
/** pathname the motion layer was last started for (scroll reset only when the page really changed) */
let lastStartedPath: string | null = null;

/**
 * Mounted once in the root layout, as a sibling of the header/page tree, and renders nothing.
 *
 * - once: smooth scrolling (Lenis) and link handling (placeholder links, same-page hash scroll);
 * - per pathname: emulate a fresh page load. The previous page's motion is torn down (timelines, scroll triggers, text
 *   splits reverted; `motion-ready` removed so the pre-animation hidden state applies again), then, once the fonts have
 *   loaded, the route's interactions are registered and `motion-ready` is set.
 *
 * With "reduce motion" on there is no smooth scrolling, and only the interactions in `userStartedIds` are registered:
 * everything the others would reveal is simply there.
 *
 * Idempotent under React strict mode (double-invoked effects) and Fast Refresh: every start is cancelled by its cleanup
 * and `destroy()` is safe to call on anything that was started.
 */
export default function MotionRoot() {
  const pathname = usePathname();
  const runnerRef = useRef<Runner | null>(null);

  // smooth scroll + anchors: one instance for the lifetime of the layout
  useEffect(() => {
    const uninstallAnchors = installAnchors();
    if (prefersReducedMotion()) return uninstallAnchors;
    const lenis = createLenis();
    setLenis(lenis);
    return () => {
      uninstallAnchors();
      if (getLenis() === lenis) setLenis(null);
      lenis.destroy();
    };
  }, []);

  // teardown of the outgoing page: a layout-effect cleanup runs during the commit that swaps the page, before React
  // touches the old nodes, so split text is reverted first and React never reconciles a mutated subtree
  useLayoutEffect(
    () => () => {
      cancelAnchorScroll();
      resetLenis();
      runnerRef.current?.destroy();
      runnerRef.current = null;
    },
    [pathname],
  );

  // start of the incoming page
  useEffect(() => {
    // from here on this effect sets `motion-ready`, whatever happens; the fallback would show the page mid-navigation
    window.cancelMotionFallback?.();
    let cancelled = false;
    const soft = booted;
    if (soft && lastStartedPath !== pathname) resetFocusAfterNavigation();
    void (async () => {
      try {
        const { gsap, ScrollTrigger, SplitText } = loadGsap();
        await whenReady();
        if (cancelled) return;
        if (soft && lastStartedPath !== pathname && !location.hash) {
          // the router has already reset the scroll position; make smooth scrolling agree before positions are measured
          const lenis = getLenis();
          if (lenis) {
            lenis.scrollTo(0, { immediate: true, force: true });
            lenis.resize();
          }
        }
        const scrollBefore = window.scrollY;
        // `motion-ready` already set means the fallback has shown the page: hiding it again to play its reveals would flicker
        const still = prefersReducedMotion() || document.documentElement.classList.contains("motion-ready");
        const ids = interactionIdsFor(pathname);
        runnerRef.current = initMotion({
          gsap,
          ScrollTrigger,
          SplitText,
          data: runnerData,
          ids: still ? ids.filter((id) => userStartedIds.has(id)) : ids,
          componentRoots,
        });
        booted = true;
        lastStartedPath = pathname;
        if (soft) {
          ScrollTrigger.refresh();
          // Tearing down the previous page's triggers made ScrollTrigger record the scroll position it restores after a
          // refresh(); a page without triggers of its own lets that stale value win and the page would jump back to the
          // old offset. Whatever the refresh did, the page stays where the router left it.
          if (Math.abs(window.scrollY - scrollBefore) > 1) {
            const lenis = getLenis();
            if (lenis) {
              lenis.resize(); // smooth scrolling has not seen the jump yet: sync it, or it would ignore a request for where it thinks it is
              lenis.scrollTo(scrollBefore, { immediate: true, force: true });
            } else window.scrollTo({ top: scrollBefore, left: 0, behavior: "instant" });
          }
        }
      } catch (err) {
        // never leave the page in its pre-animation hidden state
        console.error("motion failed to start", err);
        document.documentElement.classList.add("motion-ready");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [pathname]);

  return null;
}
