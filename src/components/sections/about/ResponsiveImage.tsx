import type { ResponsiveImage as ResponsiveImageData } from "@/data/about";

interface ResponsiveImageProps {
  image: ResponsiveImageData;
  className: string;
}

/** The `srcset` attribute of an image with width descriptors. */
export const toSrcSet = (candidates: ResponsiveImageData["srcSet"]) =>
  candidates.map(({ url, width }) => `${url} ${width}w`).join(", ");

/** Full-width lazy image with a width-descriptor `srcset`. */
export function ResponsiveImage({ image, className }: ResponsiveImageProps) {
  return (
    <img src={image.src} loading="lazy" sizes="100vw" srcSet={toSrcSet(image.srcSet)} alt="" className={className} />
  );
}
