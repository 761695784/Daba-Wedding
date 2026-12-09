"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import type { MediaItem } from "@/types/wedding";

interface PhotoBook3DProps {
  photos: MediaItem[];
  onOpenLightbox: (photo: MediaItem) => void;
}

/**
 * CHAPITRE I — LE LIVRE PHOTO 3D INTERACTIF
 * Véritable album relié dont les pages tournent en 3D (rotateY + perspective 2200px)
 * au clic, aux flèches ou par geste tactile (swipe).
 */
export function PhotoBook3D({ photos, onOpenLightbox }: PhotoBook3DProps) {
  // Build spreads: pairs of 2 photos per open double-page
  const safePhotos =
    photos.length >= 2
      ? photos
      : [...photos, ...photos].slice(0, Math.max(2, photos.length * 2));

  const spreads: [MediaItem, MediaItem][] = [];
  for (let i = 0; i < safePhotos.length; i += 2) {
    const left = safePhotos[i];
    const right = safePhotos[(i + 1) % safePhotos.length];
    spreads.push([left, right]);
  }

  const [spreadIdx, setSpreadIdx] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const touchStartX = useRef<number | null>(null);

  const total = spreads.length;
  const currentSpread = spreads[spreadIdx] ?? spreads[0];

  const turnNext = () => {
    setDirection(1);
    setSpreadIdx((prev) => (prev + 1) % total);
  };

  const turnPrev = () => {
    setDirection(-1);
    setSpreadIdx((prev) => (prev - 1 + total) % total);
  };

  return (
    <div className="relative mx-auto w-full max-w-5xl select-none">
      {/* 3D Book Perspective Stage */}
      <div
        className="relative mx-auto [perspective:2200px]"
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null) return;
          const delta =
            (e.changedTouches[0]?.clientX ?? touchStartX.current) -
            touchStartX.current;
          if (delta < -45) turnNext();
          if (delta > 45) turnPrev();
          touchStartX.current = null;
        }}
      >
        {/* Leather/Linen Book Hardcover Shadow Base */}
        <div className="relative rounded-[1.6rem] bg-gradient-to-b from-[#5d111e] to-[#3b0b13] p-2.5 shadow-[0_38px_90px_rgba(59,11,19,0.28)] sm:p-4">
          {/* Open Spread Paper Block */}
          <div className="relative overflow-hidden rounded-[1.1rem] bg-[#fbf7f0] shadow-inner">
            {/* Subtle stacked pages edge on left & right */}
            <div className="pointer-events-none absolute inset-y-2 left-0 z-20 w-2 bg-gradient-to-r from-[#d8cbb8] to-transparent opacity-80" />
            <div className="pointer-events-none absolute inset-y-2 right-0 z-20 w-2 bg-gradient-to-l from-[#d8cbb8] to-transparent opacity-80" />

            {/* Central Binding Crease Shadow */}
            <div className="pointer-events-none absolute inset-y-0 left-1/2 z-20 hidden w-12 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#502212]/22 to-transparent md:block" />

            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={spreadIdx}
                custom={direction}
                initial={{
                  rotateY: direction > 0 ? 48 : -48,
                  opacity: 0.2,
                  scale: 0.98,
                }}
                animate={{
                  rotateY: 0,
                  opacity: 1,
                  scale: 1,
                }}
                exit={{
                  rotateY: direction > 0 ? -48 : 48,
                  opacity: 0.15,
                  scale: 0.98,
                }}
                transition={{
                  duration: 0.65,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ transformStyle: "preserve-3d" }}
                className="grid grid-cols-1 md:grid-cols-2"
              >
                {currentSpread.map((photo, sideIdx) => (
                  <div
                    key={`${photo.id}-${sideIdx}`}
                    className={`relative flex flex-col justify-between p-4 sm:p-7 ${
                      sideIdx === 0
                        ? "border-b border-bordeaux/10 md:border-b-0 md:border-r"
                        : ""
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => onOpenLightbox(photo)}
                      className="group relative aspect-square w-full overflow-hidden rounded-xl bg-sable shadow-[0_12px_30px_rgba(80,34,18,0.12)] focus-visible:outline-bordeaux"
                    >
                      <Image
                        src={photo.src}
                        alt={photo.title}
                        fill
                        sizes="(min-width: 768px) 42vw, 90vw"
                        className="object-cover object-top transition-transform duration-1000 group-hover:scale-105"
                      />
                      <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-bordeaux-nuit/70 text-champagne-clair opacity-0 backdrop-blur-sm transition group-hover:opacity-100">
                        <Maximize2 className="h-4 w-4" />
                      </span>
                    </button>

                    <div className="mt-4 flex items-baseline justify-between gap-3">
                      <p className="font-display text-lg italic text-encre sm:text-xl">
                        {photo.title}
                      </p>
                      <span className="shrink-0 text-[11px] tracking-[0.2em] text-taupe">
                        {String(spreadIdx * 2 + sideIdx + 1).padStart(2, "0")}
                      </span>
                    </div>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Tactile Page-Turn Controls */}
      <div className="mt-7 flex items-center justify-center gap-5">
        <button
          type="button"
          onClick={turnPrev}
          aria-label="Page précédente du livre"
          className="flex h-12 w-12 items-center justify-center rounded-full border border-bordeaux/25 bg-blanc text-bordeaux shadow-sm transition hover:bg-bordeaux hover:text-blanc"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-2">
          {spreads.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => {
                setDirection(i > spreadIdx ? 1 : -1);
                setSpreadIdx(i);
              }}
              aria-label={`Double-page ${i + 1}`}
              className={`h-2 rounded-full transition-all ${
                i === spreadIdx
                  ? "w-8 bg-bordeaux"
                  : "w-2 bg-bordeaux/25 hover:bg-bordeaux/50"
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={turnNext}
          aria-label="Tourner la page du livre"
          className="flex h-12 w-12 items-center justify-center rounded-full border border-bordeaux/25 bg-blanc text-bordeaux shadow-sm transition hover:bg-bordeaux hover:text-blanc"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
