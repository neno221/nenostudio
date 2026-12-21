/**
 * Movement of the slide carousel (`Slider`), attached after mount: slide transforms, arrow visibility, keyboard focus and
 * the aria state of the slides. React never re-renders the styles and attributes written here.
 *
 * Every slide is as wide as the mask, so one step is one slide including its margin. The slides themselves hold no
 * focusable elements; if that changes, those of the hidden slides need `tabindex="-1"`.
 */

type Direction = -1 | 1;

export function initSlider(root: HTMLElement): () => void {
  const left = root.querySelector<HTMLElement>(":scope > .slider-arrow-left");
  const right = root.querySelector<HTMLElement>(":scope > .slider-arrow-right");
  const liveRegion = root.querySelector<HTMLElement>(".slider-aria-label");
  const slides = Array.from(root.querySelectorAll<HTMLElement>(".slider-slide"));
  if (!left || !right || !liveRegion || slides.length === 0) return () => {};

  const last = slides.length - 1;
  let index = 0;
  let step = 0;
  /** The slide that a wrap-around moved out past the end of the row; it is put back before the next move. */
  let parked: HTMLElement | null = null;

  /** Jumps to `x` without animating. */
  const snap = (els: HTMLElement[], x: number) => {
    for (const el of els) {
      el.style.transition = "none";
      el.style.transform = `translateX(${x}px)`;
    }
  };
  const animate = (els: HTMLElement[], x: number) => {
    for (const el of els) {
      el.style.transition = "transform 500ms ease";
      el.style.transform = `translateX(${x}px)`;
    }
  };
  /** Reading a layout property makes the browser apply a snap, so that the next transition starts from there. */
  const flush = () => void slides[0].offsetHeight;

  /** Hides an arrow; if it has the focus, the other arrow takes it, otherwise it would fall back to the page. */
  const hideArrow = (arrow: HTMLElement, other: HTMLElement) => {
    if (document.activeElement === arrow) other.focus({ preventScroll: true });
    arrow.style.display = "none";
  };

  const updateState = () => {
    slides.forEach((slide, i) => {
      if (i === index) slide.removeAttribute("aria-hidden");
      else slide.setAttribute("aria-hidden", "true");
    });
    left.style.display = right.style.display = "";
    if (index === 0) hideArrow(left, right);
    if (index === last) hideArrow(right, left);
  };

  const move = (direction: Direction) => {
    const leaving = slides[index];
    const from = -index * step;
    const next = index + direction;
    const wraps = next < 0 || next > last;
    index = wraps ? last - index : next;
    const to = -index * step;

    updateState();
    liveRegion.textContent = `Slide ${index + 1} of ${slides.length}.`;

    if (wraps) {
      const others = slides.filter((slide) => slide !== leaving);
      snap(others, to + direction * step);
      snap([leaving], from);
      flush();
      animate(others, to);
      animate([leaving], from - direction * step);
      parked = leaving;
      return;
    }
    if (parked) {
      snap([parked], from);
      parked = null;
      flush();
    }
    animate(slides, to);
  };

  /** Measures one step and, when it changed, puts the slides in place without animating. */
  const place = () => {
    const { width, marginLeft, marginRight } = getComputedStyle(slides[0]);
    const measured = parseFloat(width) + parseFloat(marginLeft) + parseFloat(marginRight);
    if (measured === step) return;
    step = measured;
    snap(slides, -index * step);
  };

  slides.forEach((slide, i) => {
    slide.setAttribute("role", "group");
    slide.setAttribute("aria-label", `${i + 1} of ${slides.length}`);
  });
  updateState();
  place();

  const resizeObserver = new ResizeObserver(place);
  resizeObserver.observe(slides[0]);

  const listeners = new AbortController();
  const { signal } = listeners;
  let pressed: HTMLElement | null = null;
  for (const [arrow, direction] of [[left, -1], [right, 1]] as Array<[HTMLElement, Direction]>) {
    arrow.addEventListener("click", () => move(direction), { signal });
    arrow.addEventListener(
      "keydown",
      (event) => {
        if (event.key !== "Enter" && event.key !== " ") return;
        event.preventDefault();
        // A key held down until the last slide keeps repeating on the arrow that took the focus: don't turn back.
        if (!event.repeat) pressed = arrow;
        if (pressed === arrow) move(direction);
      },
      { signal },
    );
  }

  return () => {
    listeners.abort();
    resizeObserver.disconnect();
  };
}
