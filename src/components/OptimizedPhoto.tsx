/**
 * OptimizedPhoto — zero-runtime-dep <picture> wrapper for local studio/tattoo photos.
 *
 * Emits a WebP <source> companion alongside the original fallback <img> ONLY for
 * relative `/images/**` paths ending in `.jpg`, `.jpeg`, or `.png`. External URLs
 * (Behold/Instagram CDN), data URLs, SVGs, existing WebP files, and non-`/images/`
 * assets pass through as a plain <img>.
 */

import type { CSSProperties } from "react";

const LOCAL_RASTER_RE = /^\/images\/.+\.(jpe?g|png)$/i;

export function toLocalWebpPath(src: string): string | null {
  if (src.includes("..") || !LOCAL_RASTER_RE.test(src)) return null;
  return src.replace(/\.(jpe?g|png)$/i, ".webp");
}

export interface OptimizedPhotoProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  style?: CSSProperties;
  loading?: "eager" | "lazy";
  decoding?: "async" | "sync" | "auto";
  fetchPriority?: "high" | "low" | "auto";
  className?: string;
}

export default function OptimizedPhoto({
  src,
  alt,
  width,
  height,
  style,
  loading,
  decoding,
  fetchPriority,
  className,
}: OptimizedPhotoProps) {
  const webpSrc = toLocalWebpPath(src);

  const img = (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      style={style}
      loading={loading}
      decoding={decoding}
      fetchPriority={fetchPriority}
      className={className}
    />
  );

  if (!webpSrc) {
    return img;
  }

  return (
    <picture style={{ display: "contents" }}>
      <source srcSet={webpSrc} type="image/webp" />
      {img}
    </picture>
  );
}
