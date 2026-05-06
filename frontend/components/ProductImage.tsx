"use client";

import { useState } from "react";

interface Props {
  src: string;
  alt: string;
}

export default function ProductImage({ src, alt }: Props) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative aspect-square w-full max-w-md mx-auto bg-gray-100 rounded-2xl overflow-hidden">
      {!loaded && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-12 h-12 rounded-full border-4 border-gray-200 border-t-indigo-500 animate-spin" />
        </div>
      )}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        onError={(e) => {
          (e.currentTarget as HTMLImageElement).src =
            "https://placehold.co/600x600/e2e8f0/94a3b8?text=Product+Image";
          setLoaded(true);
        }}
        className={`w-full h-full object-cover transition-opacity duration-300 ${loaded ? "opacity-100" : "opacity-0"}`}
      />
    </div>
  );
}
