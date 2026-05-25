"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface PortfolioImageProps {
  src: string;
  alt: string;
  fallback?: string;
  className?: string;
  fill?: boolean;
  sizes?: string;
  priority?: boolean;
}

export function PortfolioImage({
  src,
  alt,
  fallback,
  className,
  fill = true,
  sizes = "(max-width: 768px) 100vw, 33vw",
  priority = false,
}: PortfolioImageProps) {
  const [imgSrc, setImgSrc] = useState(src);

  return (
    <Image
      src={imgSrc}
      alt={alt}
      fill={fill}
      sizes={sizes}
      priority={priority}
      className={cn("object-cover transition-transform duration-500", className)}
      onError={() => {
        if (fallback && imgSrc !== fallback) setImgSrc(fallback);
      }}
    />
  );
}
