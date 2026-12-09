"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Calendar, MapPin } from "lucide-react";
import { DemoWatermarkTag } from "@/components/shared/DemoWatermarkTag";
import { useWeddingStore } from "@/components/providers/WeddingStoreProvider";
import { CHAPTER_STATUS_META } from "@/lib/data/repository";

export function ChaptersIndex() {
  const { data } = useWeddingStore();
  const visibleChapters = data.chapters
    .filter((c) => CHAPTER_STATUS_META[c.status].isPubliclyVisible)
    .sort((a, b) => a.order - b.order);

  return (
    <div className="min-h-screen bg-paper-grain pb-24 pt-28 sm:pt-36">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl border-b border-ink/12 pb-10">
          <p className="font-mono text-[10.5px] uppercase tracking-[0.34em] text-brass-deep">
            Une histoire qui s&apos;écrit progressivement
          </p>
          <h1 className="mt-4 font-display text-5xl font-light text-ink sm:text-7xl">
            Les Chapitres du Mariage
          </h1>
          <p className="mt-5 text-sm leading-relaxed text-ink-muted sm:text-base">
            La dot, la mairie, l&apos;église et la réception ne sont jamais
            mélangées : chaque cérémonie dispose de sa propre atmosphère, de son
            statut de publication et de son album dédié — et de nouveaux
            chapitres (voyage de noces, anniversaires) pourront s&apos;y ajouter
            au fil des années.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-2">
          {visibleChapters.map((ch) => {
            const status = CHAPTER_STATUS_META[ch.status];
            const mediaCount = data.media.filter(
              (m) => m.chapterSlug === ch.slug && m.isPublished
            ).length;

            const isDarkCard =
              ch.atmosphere === "church" || ch.atmosphere === "reception";

            return (
              <Link
                key={ch.id}
                href={`/chapitres/${ch.slug}`}
                className={`group flex flex-col overflow-hidden rounded-[2rem] transition duration-500 shadow-[0_20px_60px_rgba(59,11,19,0.08)] hover:-translate-y-1 ${
                  isDarkCard
                    ? "on-dark bg-maison-nuit text-blanc"
                    : "bg-ivoire text-encre"
                }`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={ch.coverImage}
                    alt={ch.title}
                    fill
                    sizes="(min-width: 1024px) 46vw, 100vw"
                    className="object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-indigo-night/70 via-transparent to-transparent" />
                  <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                    <span className="bg-indigo-night/85 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.24em] text-brass-glow">
                      Chapitre {ch.romanNumeral}
                    </span>
                    <span className="bg-paper/92 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-ink">
                      {status.label}
                    </span>
                  </div>
                  {ch.isDemoMedia && (
                    <div className="absolute bottom-3 right-3">
                      <DemoWatermarkTag label="Visuel temporaire" />
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between p-7 sm:p-9">
                  <div>
                    <div
                      className={`flex flex-wrap items-center gap-4 font-mono text-[10px] uppercase tracking-[0.22em] ${
                        isDarkCard ? "text-brass-glow" : "text-brass-deep"
                      }`}
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5" />
                        {ch.dateLabel}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5" />
                        {ch.venueLabel}
                      </span>
                    </div>

                    <h2 className="mt-4 font-display text-3xl font-light sm:text-4xl">
                      {ch.title}
                    </h2>
                    <p
                      className={`mt-1.5 font-display text-lg italic ${
                        isDarkCard ? "text-paper/70" : "text-ink-muted"
                      }`}
                    >
                      {ch.subtitle}
                    </p>
                    <p
                      className={`mt-4 text-sm leading-relaxed ${
                        isDarkCard ? "text-paper/75" : "text-ink-muted"
                      }`}
                    >
                      {ch.introduction}
                    </p>
                  </div>

                  <div
                    className={`mt-7 flex items-center justify-between border-t pt-5 ${
                      isDarkCard ? "border-paper/15" : "border-ink/10"
                    }`}
                  >
                    <span
                      className={`font-mono text-[10.5px] uppercase tracking-[0.2em] ${
                        isDarkCard ? "text-paper/60" : "text-ink-muted"
                      }`}
                    >
                      {status.hasGalleryAvailable
                        ? `${mediaCount} souvenir${mediaCount > 1 ? "s" : ""} disponible${mediaCount > 1 ? "s" : ""}`
                        : "État d'attente éditorial"}
                    </span>
                    <span
                      className={`inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] ${
                        isDarkCard
                          ? "text-brass-glow group-hover:text-paper"
                          : "text-ink group-hover:text-brass-deep"
                      }`}
                    >
                      <span>Ouvrir</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
