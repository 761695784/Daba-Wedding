"use client";

import { useState } from "react";
import Image from "next/image";
import { Clock, Film, Play, X } from "lucide-react";
import { DemoWatermarkTag } from "@/components/shared/DemoWatermarkTag";
import { useWeddingStore } from "@/components/providers/WeddingStoreProvider";
import type { VideoFilm } from "@/types/wedding";

export function CinemaRoom() {
  const { data, pauseSound } = useWeddingStore();
  const [selectedFilm, setSelectedFilm] = useState<VideoFilm | null>(null);

  const featuredFilm = data.films[0];
  const otherFilms = data.films.slice(1);

  return (
    <div className="min-h-screen bg-woven-indigo pb-24 pt-28 text-paper sm:pt-36">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="max-w-3xl border-b border-paper/15 pb-10">
          <p className="font-mono text-[10.5px] uppercase tracking-[0.34em] text-brass-glow">
            Salle de projection privée
          </p>
          <h1 className="mt-4 font-display text-5xl font-light text-paper sm:text-7xl">
            Les Films du Mariage
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-paper/70 sm:text-base">
            Teaser officiel, moments forts de la dot, de la mairie, de
            l&apos;église, de la réception, discours et grand film patrimonial.
            Aucune vidéo lourde n&apos;est chargée automatiquement afin de
            préserver la fluidité sur mobile.
          </p>
        </div>

        {/* Featured Teaser Screening */}
        {featuredFilm && (
          <div className="mt-12">
            <button
              type="button"
              onClick={() => setSelectedFilm(featuredFilm)}
              className="group relative block aspect-[16/9] w-full overflow-hidden border border-brass/35 bg-indigo-velvet text-left lg:aspect-[21/9]"
            >
              <Image
                src={featuredFilm.posterImage}
                alt={featuredFilm.title}
                fill
                priority
                sizes="100vw"
                className="object-cover object-[65%_25%] transition-transform duration-1000 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-indigo-night/92 via-indigo-night/40 to-indigo-night/25" />

              {featuredFilm.isDemoMedia && (
                <div className="absolute right-4 top-4">
                  <DemoWatermarkTag label="Affiche de démonstration" />
                </div>
              )}

              {/* Center Play Medallion */}
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="flex h-20 w-20 items-center justify-center rounded-full border border-brass/75 bg-indigo-night/70 text-brass-glow backdrop-blur-sm transition duration-500 group-hover:scale-110 group-hover:bg-brass group-hover:text-indigo-night">
                  <Play className="ml-1 h-7 w-7" strokeWidth={1.5} />
                </span>
              </div>

              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10">
                <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase tracking-[0.26em] text-brass-glow">
                  <span>À l&apos;affiche</span>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {featuredFilm.durationLabel}
                  </span>
                </div>
                <h2 className="mt-2 font-display text-3xl font-light text-paper sm:text-5xl">
                  {featuredFilm.title}
                </h2>
                <p className="mt-2 max-w-xl text-sm text-paper/75">
                  {featuredFilm.subtitle}
                </p>
              </div>
            </button>
          </div>
        )}

        {/* Program Grid */}
        <div className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {otherFilms.map((film) => (
            <button
              key={film.id}
              type="button"
              onClick={() => setSelectedFilm(film)}
              className="group flex flex-col overflow-hidden border border-paper/14 bg-indigo-velvet/70 text-left transition hover:border-brass/65"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={film.posterImage}
                  alt={film.title}
                  fill
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-indigo-night/45 transition group-hover:bg-indigo-night/25" />
                <span className="absolute bottom-3 left-3 bg-indigo-night/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-brass-glow">
                  {film.durationLabel}
                </span>
                <span className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full border border-paper/35 bg-indigo-night/70 text-paper transition group-hover:border-brass group-hover:bg-brass group-hover:text-indigo-night">
                  <Play className="ml-0.5 h-4 w-4" />
                </span>
              </div>
              <div className="p-6">
                <h3 className="font-display text-2xl font-light text-paper group-hover:text-brass-glow">
                  {film.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-paper/65">
                  {film.subtitle}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Cinema Player Modal (On-Demand — Never Auto-Loads Heavy Video) */}
      {selectedFilm && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedFilm.title}
          onClick={() => setSelectedFilm(null)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/92 p-4 backdrop-blur-md sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl border border-brass/35 bg-indigo-night text-paper"
          >
            <div className="flex items-center justify-between border-b border-paper/15 px-6 py-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-brass-glow">
                  Salle de projection
                </p>
                <h2 className="font-display text-2xl text-paper">
                  {selectedFilm.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedFilm(null)}
                aria-label="Fermer le lecteur"
                className="flex h-9 w-9 items-center justify-center border border-paper/20 text-paper hover:border-brass-glow hover:text-brass-glow"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {selectedFilm.videoUrl ? (
              <div className="aspect-video w-full bg-black">
                <video
                  src={selectedFilm.videoUrl}
                  poster={selectedFilm.posterImage}
                  controls
                  autoPlay
                  playsInline
                  preload="metadata"
                  onPlay={() => pauseSound()}
                  className="h-full w-full"
                />
              </div>
            ) : (
              <div className="relative flex aspect-video w-full flex-col items-center justify-center overflow-hidden p-8 text-center">
                <Image
                  src={selectedFilm.posterImage}
                  alt={selectedFilm.title}
                  fill
                  className="object-cover opacity-25 blur-[2px]"
                />
                <div className="relative z-10 max-w-lg">
                  <Film
                    className="mx-auto h-10 w-10 text-brass-glow"
                    strokeWidth={1.3}
                  />
                  <p className="mt-4 font-display text-3xl italic text-paper">
                    Projection prête pour le film officiel
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-paper/75">
                    Cet espace cinéma accueillera le fichier vidéo monté (MP4,
                    streaming HLS ou lien privé) dès sa publication depuis
                    l&apos;atelier d&apos;administration.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
