"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

/** next/image that shows `fallback` instead of a broken icon when it fails. */
export function SafeImage({
  fallback = null,
  alt,
  ...props
}: ImageProps & { fallback?: React.ReactNode }) {
  const [failedSrc, setFailedSrc] = useState<ImageProps["src"] | null>(null);

  if (failedSrc === props.src) return <>{fallback}</>;

  return <Image {...props} alt={alt} onError={() => setFailedSrc(props.src)} />;
}
