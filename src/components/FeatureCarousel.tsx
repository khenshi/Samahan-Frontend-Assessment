"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

type Feature = { image: string; description: string };

export default function FeatureCarousel({ features, title }: { features: Feature[]; title: string }) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!features.length) return null;

  const feature = features[activeIndex];
  const previous = () => setActiveIndex((index) => (index - 1 + features.length) % features.length);
  const next = () => setActiveIndex((index) => (index + 1) % features.length);

  return (
    <>
      <section className="flex w-full max-w-full pb-6 gap-3 overflow-x-auto scrollbar-thumb-white/10 scrollbar-track-(--background-secondary) scrollbar-thin whitespace-nowrap md:hidden">
        {features.map((item) => (
          <figure className="w-75 flex-none overflow-hidden" key={item.image}>
            <div className="aspect-auto overflow-hidden">
              <img src={item.image} alt={`${title} integration preview`} className="h-full w-full rounded-xl object-cover object-top opacity-90" />
            </div>
            <figcaption className="mt-5 whitespace-normal text-sm text-(--foreground-tertiary)">{item.description}</figcaption>
          </figure>
        ))}
      </section>

      <figure className="hidden overflow-hidden md:block">
        <div className="overflow-hidden rounded-2xl">
          <img src={feature.image} alt={`${title} integration preview`} className="aspect-[1.48] h-full w-full object-cover object-top" />
        </div>
        <figcaption className="flex items-start justify-between pt-3 text-[12px] text-(--foreground-tertiary)">
          <p>{feature.description}</p>
          <div className="flex shrink-0 items-center gap-2">
            <button aria-label="Previous figure" className="p-1 transition rounded-full hover:text-(--foreground) hover:bg-white/10" onClick={previous}>
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button aria-label="Next figure" className="p-1 transition rounded-full hover:text-(--foreground) hover:bg-white/10" onClick={next}>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </figcaption>
      </figure>
    </>
  );
}
