/**
 * Behaviour of the background video (`BackgroundVideo` + `VideoControl`), attached after mount.
 *
 * A click on the control plays or pauses the video. The icon follows the video's own `play` and `pause` events, so it is
 * right whoever stopped the video. When the visitor turns on `prefers-reduced-motion`, a playing video is paused.
 */
export function initBackgroundVideo(root: HTMLElement): () => void {
  const video = root.querySelector<HTMLVideoElement>("video");
  const control = root.querySelector<HTMLElement>(".bg-video-control");
  const pauseIcon = control?.querySelector<HTMLElement>("[data-icon='pause']");
  const playIcon = control?.querySelector<HTMLElement>("[data-icon='play']");
  if (!video || !control || !pauseIcon || !playIcon) return () => {};

  const listeners = new AbortController();
  const { signal } = listeners;

  const showIcon = () => {
    pauseIcon.hidden = video.paused;
    playIcon.hidden = !video.paused;
  };
  showIcon();
  video.addEventListener("play", showIcon, { signal });
  video.addEventListener("pause", showIcon, { signal });

  control.addEventListener(
    "click",
    () => {
      // A video that cannot start still counts as playing until it is paused.
      if (video.paused) video.play().catch(() => video.pause());
      else video.pause();
    },
    { signal },
  );

  window.matchMedia("(prefers-reduced-motion: reduce)").addEventListener(
    "change",
    (event) => {
      if (event.matches) video.pause();
    },
    { signal },
  );

  // The markup says `preload="none"` so that the video does not hold back the page's `load` event. Its first frame, which
  // differs slightly from the poster, is fetched after that.
  const loadFirstFrame = () => {
    video.preload = "metadata";
  };
  if (document.readyState === "complete") loadFirstFrame();
  else window.addEventListener("load", loadFirstFrame, { signal });

  return () => {
    listeners.abort();
    video.pause();
  };
}
