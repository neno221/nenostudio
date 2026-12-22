"use client";

import { useId, useLayoutEffect, useRef, type ReactNode } from "react";
import { initSlider } from "./slider-runtime";

interface SliderProps {
  /** Class prefix of the slider parts (`services_slider-mask`, `testimonial_slider-mask`, ...). */
  prefix: "services" | "testimonial";
  /** The `slider-slide` elements. */
  children: ReactNode;
}

const ARROW_LEFT = "/assets/images/image-7f6af13e.svg";
const ARROW_RIGHT = "/assets/images/image-a514e8fb.svg";

/**
 * Slide carousel: mask with slides and two arrows.
 *
 * After mount `initSlider` moves the slides imperatively. None of the nodes it touches carries a React-controlled `style`
 * or the `aria-*` props it writes, so re-renders leave its state alone.
 */
export function Slider({ prefix, children }: SliderProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const maskId = useId();

  useLayoutEffect(() => {
    const root = rootRef.current;
    return root ? initSlider(root) : undefined;
  }, []);

  return (
    <div ref={rootRef} role="region" aria-label="carousel" className={`${prefix}_slider slider`}>
      <div id={maskId} className={`${prefix}_slider-mask slider-mask`}>
        {children}
        <div aria-live="polite" aria-atomic="true" className="slider-aria-label" />
      </div>
      <SliderArrow prefix={prefix} side="left" label="previous slide" maskId={maskId} src={ARROW_LEFT} />
      <SliderArrow prefix={prefix} side="right" label="next slide" maskId={maskId} src={ARROW_RIGHT} />
    </div>
  );
}

interface SliderArrowProps {
  prefix: string;
  side: "left" | "right";
  label: string;
  maskId: string;
  src: string;
}

function SliderArrow({ prefix, side, label, maskId, src }: SliderArrowProps) {
  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={label}
      aria-controls={maskId}
      className={`${prefix}_slider-arrow_${side} slider-arrow-${side}`}
    >
      <div className={`${prefix}_slider-arrow_icon`}>
        <img src={src} loading="lazy" alt="" className={`${prefix}_slider-arrow_image`} />
      </div>
    </div>
  );
}
