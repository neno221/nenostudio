/** Lazy image that fills its frame; `priority` loads it at once for a page's main image. */
export function CoverImage({ src, priority }: { src: string; priority?: boolean }) {
  return (
    <img
      src={src}
      loading={priority ? undefined : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      alt=""
      className="image-cover"
    />
  );
}
