import type { ResponsiveImage as ResponsiveImageData } from "@/data/about";

interface ResponsiveImageProps {
  image: ResponsiveImageData;
  className: string;
  priority?: boolean;
}

/** Full-width image with a width-descriptor `srcset`; `priority` loads it at once for a page's main image. */
export function ResponsiveImage({ image, className, priority }: ResponsiveImageProps) {
  const srcSet = image.srcSet.map(({ url, width }) => `${url} ${width}w`).join(", ");

  return (
    <img
      src={image.src}
      loading={priority ? undefined : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      sizes="100vw"
      srcSet={srcSet}
      alt=""
      className={className}
    />
  );
}
