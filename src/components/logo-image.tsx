/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

const BASE =
  "size-8 md:size-10 border rounded-full shadow ring-2 ring-border flex-none";

function initialsOf(name: string) {
  return name
    .split(/[\s,]+/)
    .filter((word) => /^[A-Z]/.test(word))
    .slice(0, 2)
    .map((word) => word[0])
    .join("");
}

export function LogoImage({
  src,
  alt,
  fallback,
}: {
  src?: string;
  alt: string;
  /** Text shown when there is no image; defaults to the initials of `alt`. */
  fallback?: string;
}) {
  const [imageError, setImageError] = useState(false);

  if (!src || imageError) {
    return (
      <div
        aria-hidden
        className={cn(
          BASE,
          "bg-muted flex items-center justify-center text-xs md:text-sm font-semibold text-muted-foreground"
        )}
      >
        {fallback ?? initialsOf(alt)}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={cn(BASE, "p-1 overflow-hidden object-contain bg-white")}
      onError={() => setImageError(true)}
    />
  );
}
