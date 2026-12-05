"use client";

import Image from "next/image";
import { useState } from "react";
import { Skeleton } from "./Skeleton";

export default function OptimizedImage({
  src,
  alt,
  fill = false,
  width,
  height,
  className = "",
  priority = false,
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw",
  skeletonClassName = "",
}) {
  const isSvg = typeof src === "string" && src.endsWith(".svg");
  const [loaded, setLoaded] = useState(isSvg);

  return (
    <div className={`relative overflow-hidden ${fill ? "h-full w-full" : ""} ${className}`}>
      {!loaded && (
        <Skeleton
          className={`absolute inset-0 z-10 ${skeletonClassName} ${fill ? "h-full w-full" : ""}`}
        />
      )}
      <Image
        src={src}
        alt={alt}
        fill={fill}
        width={!fill ? width : undefined}
        height={!fill ? height : undefined}
        sizes={sizes}
        priority={priority}
        loading={priority ? "eager" : "lazy"}
        unoptimized={isSvg}
        onLoad={() => setLoaded(true)}
        onLoadingComplete={() => setLoaded(true)}
        className={`object-cover transition-opacity duration-220 ease-[cubic-bezier(0.2,0,0,1)] ${loaded ? "opacity-100" : "opacity-0"} ${fill ? "absolute inset-0 h-full w-full" : ""}`}
      />
    </div>
  );
}
