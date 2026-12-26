"use client";

import Image, { type StaticImageData } from "next/image";
import { useState } from "react";

type Slide = { src: StaticImageData; alt: string };

type ProjectImagesProps = {
  images: Slide[];
  sizes: string;
};

export default function ProjectImages({ images, sizes }: ProjectImagesProps) {
  const [index, setIndex] = useState(0);
  const slide = images[index];

  if (images.length === 1) {
    return (
      <Image
        src={slide.src}
        alt={slide.alt}
        width={slide.src.width}
        height={slide.src.height}
        sizes={sizes}
        className="h-auto w-full"
      />
    );
  }

  const step = (offset: number) => {
    setIndex((current) => (current + offset + images.length) % images.length);
  };

  return (
    <div>
      <div className="relative aspect-[1910/920] w-full bg-ink">
        <Image
          src={slide.src}
          alt={slide.alt}
          width={slide.src.width}
          height={slide.src.height}
          sizes={sizes}
          className="h-full w-full object-contain"
        />
      </div>
      <div className="flex items-center justify-between gap-4 border-t border-ink/25 px-4 py-1 text-sm font-medium">
        <button
          type="button"
          onClick={() => step(-1)}
          className="inline-flex min-h-11 items-center underline decoration-ink/40 underline-offset-4 transition-colors hover:decoration-accent hover:decoration-2"
        >
          Previous
          <span className="sr-only"> image</span>
        </button>
        <p className="font-display text-base italic text-ink-soft" aria-live="polite">
          {String(index + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
        </p>
        <button
          type="button"
          onClick={() => step(1)}
          className="inline-flex min-h-11 items-center underline decoration-ink/40 underline-offset-4 transition-colors hover:decoration-accent hover:decoration-2"
        >
          Next
          <span className="sr-only"> image</span>
        </button>
      </div>
    </div>
  );
}
