"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { Film, Maximize2, Shuffle } from "lucide-react";
import type { MediaItem } from "@/types/wedding";

interface ReceptionDeck3DProps {
  photos: MediaItem[];
  onOpenLightbox: (photo: MediaItem) => void;
  onOpenCinema: () => void;
}

/**
 * CHAPITRE IV — ÉVENTAIL / DECK 3D INTERACTIF (LA RÉCEPTION)
 * Pile photographique tactile en éventail 3D : un clic ou geste fait glisser
 * la photo suivante au premier plan avec un mouvement fluide et organique.
 */
export function ReceptionDeck3D({
  photos,
  onOpenLightbox,
  onOpenCinema,
}: ReceptionDeck3DProps) {
  const [order, setOrder] = useState<MediaItem[]>(() => photos);

  const cycleNext = () => {
    setOrder((prev) => {
      if (prev.length <= 1) return prev;
      return [...prev.slice(1), prev[0]];
    });
  };

  const topPhoto = order[0];

  return (
    <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
      {/* Left Interactive 3D Fanned Photo Stack */}
      <div className="relative flex flex-col items-center lg:col-span-7">
        <div className="relative h-[340px] w-full max-w-[480px] sm:h-[420px]">
          {order
            .slice(0, 4)
            .reverse()
            .map((photo, revIdx, arr) => {
              const stackPos = arr.length - 1 - revIdx; // 0 = top
              const rotate =
                stackPos === 0 ? 0 : stackPos === 1 ? -6 : stackPos === 2 ? 7 : -11;
              const translateX =
                stackPos === 0 ? 0 : stackPos === 1 ? -22 : stackPos === 2 ? 26 : -34;
              const translateY = stackPos * 10;
              const scale = 1 - stackPos * 0.055;

              return (
                <motion.div
                  key={photo.id}
                  layout
                  animate={{
                    rotate,
                    x: translateX,
                    y: translateY,
                    scale,
                    zIndex: 30 - stackPos,
                    opacity: 1 - stackPos * 0.14,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 230,
                    damping: 24,
                  }}
                  onClick={() => {
                    if (stackPos === 0) cycleNext();
                  }}
                  className={`absolute inset-0 overflow-hidden rounded-[2rem] border border-champagne-clair/45 bg-bordeaux-nuit shadow-[0_28px_80px_rgba(0,0,0,0.55)] ${
                    stackPos === 0 ? "cursor-pointer" : "pointer-events-none"
                  }`}
                >
                  <Image
                    src={photo.src}
                    alt={photo.title}
                    fill
                    sizes="(min-width: 1024px) 480px, 92vw"
                    className="object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-bordeaux-nuit/80 via-transparent to-transparent" />

                  {stackPos === 0 && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenLightbox(photo);
                      }}
                      aria-label="Ouvrir en plein écran"
                      className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-bordeaux-nuit/75 text-champagne-clair backdrop-blur-sm transition hover:bg-champagne-clair hover:text-bordeaux-nuit"
                    >
                      <Maximize2 className="h-4 w-4" />
                    </button>
                  )}

                  <div className="absolute inset-x-0 bottom-0 p-6 text-blanc">
                    <p className="font-display text-2xl italic">
                      {photo.title}
                    </p>
                  </div>
                </motion.div>
              );
            })}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={cycleNext}
            className="btn btn-primary text-sm"
          >
            <Shuffle className="h-4 w-4" />
            <span>Photo suivante</span>
          </button>
          {topPhoto && (
            <button
              type="button"
              onClick={() => onOpenLightbox(topPhoto)}
              className="btn btn-ghost text-sm"
            >
              Plein écran
            </button>
          )}
        </div>
      </div>

      {/* Right Intimate Cinema Teaser Card (Zero Wall of Text!) */}
      <div className="lg:col-span-5">
        <button
          type="button"
          onClick={onOpenCinema}
          className="group relative block aspect-[4/3] w-full overflow-hidden rounded-[2rem] border border-champagne-clair/40 bg-bordeaux-nuit text-left shadow-[0_28px_80px_rgba(0,0,0,0.5)]"
        >
          <Image
            src="/media/mairie/mairie-55.jpg"
            alt="Film souvenir du mariage de Daba et Daniel"
            fill
            sizes="(min-width: 1024px) 38vw, 92vw"
            className="object-cover object-top transition-transform duration-1000 group-hover:scale-108"
          />
          <div className="absolute inset-0 bg-bordeaux-nuit/45 transition group-hover:bg-bordeaux-nuit/30" />

          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
            <span className="flex h-20 w-20 items-center justify-center rounded-full border border-champagne-clair/80 bg-bordeaux-nuit/65 text-champagne-clair backdrop-blur-md transition duration-500 group-hover:scale-110 group-hover:bg-blanc group-hover:text-bordeaux">
              <Film className="h-7 w-7" strokeWidth={1.5} />
            </span>
            <p className="script mt-5 text-4xl text-champagne-clair">
              Le Film
            </p>
            <p className="mt-1 text-xs uppercase tracking-[0.24em] text-blanc/85">
              Ouvrir la projection
            </p>
          </div>
        </button>
      </div>
    </div>
  );
}
