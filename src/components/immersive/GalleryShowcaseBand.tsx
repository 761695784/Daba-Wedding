"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Images, Maximize2 } from "lucide-react";
import type { MediaItem } from "@/types/wedding";

interface GalleryShowcaseBandProps {
  photos: MediaItem[];
  totalCount: number;
  onOpenLightbox: (photo: MediaItem) => void;
}

/**
 * VITRINE GALERIE IMMERSIVE SUR LA PAGE D'ACCUEIL
 * Ruban cinématique vivant à double défilement qui met en vedette les vraies photos
 * et donne immédiatement envie d'ouvrir la galerie complète (69 photos).
 */
export function GalleryShowcaseBand({
  photos,
  totalCount,
  onOpenLightbox,
}: GalleryShowcaseBandProps) {
  const row1 = photos.slice(0, 8);
  const row2 = photos.slice(8, 16);

  return (
    <section
      id="vitrine-galerie"
      className="relative overflow-hidden bg-blanc py-24 text-encre md:py-32"
    >
      <div className="shell mb-12 flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
        <div>
          <p className="script text-4xl text-bordeaux sm:text-5xl">
            L&apos;Album vivant
          </p>
          <h2 className="t-1 mt-1 text-encre">
            Vivez chaque{" "}
            <em className="italic text-bordeaux">émotion en images</em>
          </h2>
        </div>

        <Link href="/galeries" className="btn btn-primary shrink-0">
          <Images className="h-4 w-4" />
          <span>Ouvrir la galerie · {totalCount} photos</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Row 1 — Smooth Infinite Drift Left */}
      <div className="group relative flex overflow-hidden py-2">
        <div className="flex shrink-0 animate-[marquee-left_42s_linear_infinite] gap-4 pr-4 group-hover:[animation-play-state:paused]">
          {[...row1, ...row1].map((photo, idx) => (
            <button
              key={`r1-${photo.id}-${idx}`}
              type="button"
              onClick={() => onOpenLightbox(photo)}
              className="group/card relative h-64 w-52 shrink-0 overflow-hidden rounded-3xl bg-ivoire shadow-[0_14px_38px_rgba(80,34,18,0.12)] sm:h-80 sm:w-64"
            >
              <Image
                src={photo.src}
                alt={photo.title}
                fill
                sizes="260px"
                className="object-cover object-top transition-transform duration-700 group-hover/card:scale-108"
              />
              <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-bordeaux-nuit/75 text-champagne-clair opacity-0 backdrop-blur-sm transition group-hover/card:opacity-100">
                <Maximize2 className="h-3.5 w-3.5" />
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Row 2 — Smooth Infinite Drift Right */}
      {row2.length > 0 && (
        <div className="group relative mt-3 flex overflow-hidden py-2">
          <div className="flex shrink-0 animate-[marquee-right_48s_linear_infinite] gap-4 pr-4 group-hover:[animation-play-state:paused]">
            {[...row2, ...row2].map((photo, idx) => (
              <button
                key={`r2-${photo.id}-${idx}`}
                type="button"
                onClick={() => onOpenLightbox(photo)}
                className="group/card relative h-64 w-52 shrink-0 overflow-hidden rounded-3xl bg-ivoire shadow-[0_14px_38px_rgba(80,34,18,0.12)] sm:h-80 sm:w-64"
              >
                <Image
                  src={photo.src}
                  alt={photo.title}
                  fill
                  sizes="260px"
                  className="object-cover object-top transition-transform duration-700 group-hover/card:scale-108"
                />
                <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-bordeaux-nuit/75 text-champagne-clair opacity-0 backdrop-blur-sm transition group-hover/card:opacity-100">
                  <Maximize2 className="h-3.5 w-3.5" />
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Center Bottom Inviting CTA */}
      <div className="shell mt-12 text-center">
        <Link href="/galeries" className="btn btn-ghost">
          <span>Découvrir tous les clichés &amp; lancer le diaporama</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
