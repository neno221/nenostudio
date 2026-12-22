import type { Metadata } from "next";
import { fontVariables } from "@/lib/fonts";
import { icons, siteUrl } from "@/lib/metadata";
import MotionRoot from "@/motion/MotionRoot";
import "./globals.css";
import "./fonts.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  icons,
};

/**
 * Runs before first paint: flags scripting support and touch devices for the stylesheet. `js` hides the elements that are
 * going to be animated until `motion-ready` is set, so a page whose scripts never arrive has to set it itself: as soon as one
 * of the site's own scripts fails (not a blocked third-party one), or after 10 s. MotionRoot calls `cancelMotionFallback`
 * when it takes over.
 */
const platformScript = `!function(d,w){var c=d.documentElement.classList;c.add("js");"ontouchstart"in w&&c.add("is-touch");function show(){c.add("motion-ready")}function failed(e){var t=e.target;t&&t.tagName==="SCRIPT"&&t.src.indexOf("/_next/")>0&&show()}w.addEventListener("error",failed,true);var timer=setTimeout(show,1e4);w.cancelMotionFallback=function(){clearTimeout(timer);w.removeEventListener("error",failed,true)}}(document,window)`;

// The `js`, `is-touch` and motion state classes on <html> are set by scripts, hence suppressHydrationWarning.
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: platformScript }} />
      </head>
      <body>
        <MotionRoot />
        {children}
      </body>
    </html>
  );
}
