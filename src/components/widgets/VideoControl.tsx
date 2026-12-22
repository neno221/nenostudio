import { cx } from "@/lib/cx";

/**
 * Play/pause toggle for a `BackgroundVideo`. Both icons are rendered, each named after what a click does; the video starts
 * out paused, and `initBackgroundVideo` switches them from then on.
 */
export function VideoControl({ videoId, className }: { videoId: string; className?: string }) {
  return (
    <button
      type="button"
      aria-controls={videoId}
      className={cx("bg-video-playpause", className, "bg-video-control")}
    >
      <span data-icon="pause" hidden>
        <img loading="lazy" alt="Pause video" src="/assets/images/image-d2a56d38.svg" />
      </span>
      <span data-icon="play">
        <img src="/assets/images/image-ad8afa9a.svg" loading="lazy" alt="Play video" />
      </span>
    </button>
  );
}
