"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { Maximize2 } from "lucide-react";
import type { MediaItem } from "@/types/wedding";

interface CathedralArchesStageProps {
  photos: MediaItem[];
  scriptureReference: string;
  onOpenLightbox: (photo: MediaItem) => void;
}

/**
 * CHAPITRE III — ARCHES DE LUMIÈRE (MARIAGE RELIGIEUX)
 * Triptyque architectural en arches cathédrales avec profondeur lumineuse et souffle sacré.
 */
export function CathedralArchesStage({
  photos,
  scriptureReference,
  onOpenLightbox,
}: CathedralArchesStageProps) {
  const display = photos.slice(0, 3);

  return (
    <div className="mx-auto max-w-6xl">
      <div className="grid grid-cols-1 items-end gap-6 md:grid-cols-3 md:gap-8">
        {display.map((photo, idx) => {
          const isCenter = idx === 1;
          return (
            <motion.button
              key={photo.id}
              type="button"
              onClick={() => onOpenLightbox(photo)}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                delay: idx * 0.12,
                duration: 0.85,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{ y: -8 }}
              className={`group relative w-full overflow-hidden border border-champagne-clair/40 bg-bordeaux-nuit text-left shadow-[0_28px_80px_rgba(32,4,9,0.45)] ${
                isCenter
                  ? "aspect-[3/4.2] rounded-t-[14rem] rounded-b-3xl md:-translate-y-6"
                  : "aspect-[3/3.6] rounded-t-[11rem] rounded-b-3xl"
              }`}
            >
              <Image
                src={photo.src}
                alt={photo.title}
                fill
                sizes="(min-width: 768px) 31vw, 92vw"
                className="object-cover transition-transform duration-1000 group-hover:scale-108"
              />
              {/* Warm Candlelight Arch Aura */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-bordeaux-nuit/85 via-transparent to-champagne-clair/15"
              />
              <span className="absolute right-4 top-8 flex h-9 w-9 items-center justify-center rounded-full bg-bordeaux-nuit/70 text-champagne-clair opacity-0 backdrop-blur-sm transition group-hover:opacity-100">
                <Maximize2 className="h-4 w-4" />
              </span>
              <div className="absolute inset-x-0 bottom-0 p-6 text-center">
                <p className="font-display text-2xl italic text-blanc">
                  {photo.title}
                </p>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Single Poetic Scripture Place-holder (Zero clutter) */}
      <div className="mt-10 text-center">
        <p className="script text-3xl text-champagne-clair sm:text-4xl">
          « {scriptureReference} »
        </p>
      </div>
    </div>
  );
}
