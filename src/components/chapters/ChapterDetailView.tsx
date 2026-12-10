"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  Clock,
  Download,
  ExternalLink,
  Images,
  MapPin,
  Shirt,
  Sparkles,
  X,
} from "lucide-react";
import { CountdownDakar } from "@/components/shared/CountdownDakar";
import { useWeddingStore } from "@/components/providers/WeddingStoreProvider";
import { CHAPTER_STATUS_META } from "@/lib/data/repository";
import { WEDDING_VENUE_MAPS } from "@/lib/data/demo-data";
import type { MediaItem } from "@/types/wedding";

export function ChapterDetailView({ slug }: { slug: string }) {
  const { data } = useWeddingStore();
  const [lightboxItem, setLightboxItem] = useState<MediaItem | null>(null);

  const orderedChapters = [...data.chapters].sort((a, b) => a.order - b.order);
  const chapterIndex = orderedChapters.findIndex((c) => c.slug === slug);
  const chapter = orderedChapters[chapterIndex];

  if (!chapter) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center bg-paper px-6 pt-28 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.28em] text-brass-deep">
          Chapitre introuvable
        </p>
        <h1 className="mt-3 font-display text-4xl font-light text-ink">
          Cette page du livre n&apos;existe pas encore.
        </h1>
        <Link
          href="/chapitres"
          className="mt-6 border border-ink px-6 py-3 font-mono text-xs uppercase tracking-[0.22em] text-ink transition hover:bg-indigo-night hover:text-paper"
        >
          Retour aux chapitres
        </Link>
      </div>
    );
  }

  const statusMeta = CHAPTER_STATUS_META[chapter.status];
  const chapterPhotos = data.media.filter(
    (m) => m.chapterSlug === chapter.slug && m.isPublished
  );
  const chapterFilms = data.films.filter((f) => f.chapterSlug === chapter.slug);

  const prevChapter =
    chapterIndex > 0 ? orderedChapters[chapterIndex - 1] : undefined;
  const nextChapter =
    chapterIndex < orderedChapters.length - 1 &&
    orderedChapters[chapterIndex + 1].status !== "draft"
      ? orderedChapters[chapterIndex + 1]
      : undefined;

  const isDarkAtmosphere =
    chapter.atmosphere === "church" || chapter.atmosphere === "reception";

  const surfaceClass =
    chapter.atmosphere === "dot"
      ? "bg-ivoire text-encre"
      : chapter.atmosphere === "civil"
        ? "bg-blanc text-encre"
        : chapter.atmosphere === "church"
          ? "on-dark bg-maison-nuit text-blanc"
          : "on-dark bg-maison-bordeaux text-blanc";

  return (
    <div className={`min-h-screen ${surfaceClass}`}>
      {/* Full-Bleed Chapter Opening */}
      <section className="relative flex min-h-[68svh] items-end overflow-hidden bg-indigo-night pt-28 text-paper">
        <Image
          src={chapter.coverImage}
          alt={chapter.title}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(42,7,14,0.52) 0%, rgba(59,11,19,0.34) 42%, rgba(59,11,19,0.95) 100%)",
          }}
        />

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pb-14 pt-24 sm:px-8 lg:px-12">
          <Link
            href="/chapitres"
            className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.24em] text-brass-glow transition hover:text-paper"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Tous les chapitres</span>
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="border border-brass/50 bg-indigo-night/65 px-3 py-1 font-mono text-[10.5px] uppercase tracking-[0.28em] text-brass-glow">
              Chapitre {chapter.romanNumeral}
            </span>
            <span className="bg-paper/92 px-3 py-1 font-mono text-[10.5px] uppercase tracking-[0.2em] text-ink">
              {statusMeta.label}
            </span>
          </div>

          <h1 className="mt-5 max-w-4xl font-display text-4xl font-light leading-[1.04] text-paper sm:text-6xl lg:text-7xl">
            {chapter.title}
          </h1>
          <p className="mt-3 max-w-2xl font-display text-xl italic text-brass-glow sm:text-2xl">
            {chapter.subtitle}
          </p>
        </div>
      </section>

      {/* Chapter Details & Highlights */}
      <section className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Practical Metadata Column */}
          <aside className="lg:col-span-4">
            <div
              className={`border p-6 sm:p-8 ${
                isDarkAtmosphere
                  ? "border-paper/15 bg-paper/[0.03]"
                  : "border-ink/12 bg-paper"
              }`}
            >
              <p
                className={`font-mono text-[10px] uppercase tracking-[0.28em] ${
                  isDarkAtmosphere ? "text-brass-glow" : "text-brass-deep"
                }`}
              >
                Repères de la cérémonie
              </p>

              <dl className="mt-6 space-y-5 text-sm">
                <div className="flex items-start gap-3">
                  <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.2em] opacity-65">
                      Date
                    </dt>
                    <dd className="mt-0.5 font-medium">{chapter.dateLabel}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.2em] opacity-65">
                      Horaire
                    </dt>
                    <dd className="mt-0.5">{chapter.timeLabel}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.2em] opacity-65">
                      Lieu
                    </dt>
                    <dd className="mt-0.5">{chapter.venueLabel}</dd>
                    {(chapter.slug === "mariage-religieux" ||
                      chapter.slug === "la-reception") && (
                      <a
                        href={
                          chapter.slug === "mariage-religieux"
                            ? WEDDING_VENUE_MAPS.eglise
                            : WEDDING_VENUE_MAPS.reception
                        }
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`mt-2 inline-flex items-center gap-1.5 text-xs underline underline-offset-4 ${
                          isDarkAtmosphere
                            ? "text-champagne-clair hover:text-blanc"
                            : "text-bordeaux hover:text-encre"
                        }`}
                      >
                        <span>Voir l&apos;itinéraire sur Google Maps</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>
                {chapter.dressCode && (
                  <div className="flex items-start gap-3">
                    <Shirt className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-[0.2em] opacity-65">
                        Tenue suggérée
                      </dt>
                      <dd className="mt-0.5">{chapter.dressCode}</dd>
                    </div>
                  </div>
                )}
              </dl>

              {chapter.practicalNote && (
                <p
                  className={`mt-6 border-t pt-5 text-xs leading-relaxed ${
                    isDarkAtmosphere
                      ? "border-paper/12 text-paper/70"
                      : "border-ink/10 text-ink-muted"
                  }`}
                >
                  {chapter.practicalNote}
                </p>
              )}
            </div>
          </aside>

          {/* Editorial Introduction, Scripture Slot (Church) & Highlights */}
          <div className="lg:col-span-8">
            <p className="font-display text-2xl font-light leading-relaxed sm:text-3xl">
              {chapter.introduction}
            </p>

            {/* Dedicated Sacred Scripture Slot for Religious Ceremony */}
            {chapter.scriptureSlot && (
              <div className="mt-10 border border-brass/40 bg-paper/[0.04] p-7 sm:p-9">
                <div className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.28em] text-brass-glow">
                  <BookOpen className="h-4 w-4" />
                  <span>Parole &amp; Bénédiction</span>
                </div>
                <p className="mt-4 font-display text-2xl italic text-paper">
                  {chapter.scriptureSlot.reference}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-paper/70">
                  {chapter.scriptureSlot.note}
                </p>
              </div>
            )}

            {/* Ceremony Moments / Structure */}
            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-3">
              {chapter.highlights.map((h, i) => (
                <div
                  key={h.id}
                  className={`border-t pt-5 ${
                    isDarkAtmosphere ? "border-paper/20" : "border-ink/15"
                  }`}
                >
                  <span
                    className={`font-mono text-[10px] tracking-[0.24em] ${
                      isDarkAtmosphere ? "text-brass-glow" : "text-brass-deep"
                    }`}
                  >
                    0{i + 1}
                  </span>
                  <h2 className="mt-2 font-display text-xl font-normal">
                    {h.title}
                  </h2>
                  <p
                    className={`mt-2 text-xs leading-relaxed ${
                      isDarkAtmosphere ? "text-paper/70" : "text-ink-muted"
                    }`}
                  >
                    {h.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* =================================================================
            LIVING GALLERY OR ART-DIRECTED EMOTIONAL WAITING STATE
           ================================================================= */}
        <div className="mt-20">
          <div
            className={`mb-10 flex flex-col justify-between gap-4 border-b pb-6 sm:flex-row sm:items-end ${
              isDarkAtmosphere ? "border-paper/15" : "border-ink/12"
            }`}
          >
            <div>
              <p
                className={`font-mono text-[10.5px] uppercase tracking-[0.3em] ${
                  isDarkAtmosphere ? "text-brass-glow" : "text-brass-deep"
                }`}
              >
                Mémoire photographique du chapitre
              </p>
              <h2 className="mt-2 font-display text-3xl font-light sm:text-4xl">
                {statusMeta.hasGalleryAvailable
                  ? "Sélection éditoriale du chapitre"
                  : "Un chapitre en devenir"}
              </h2>
            </div>
            <Link
              href="/galeries"
              className={`inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.22em] ${
                isDarkAtmosphere
                  ? "text-brass-glow hover:text-paper"
                  : "text-brass-deep hover:text-ink"
              }`}
            >
              <Images className="h-3.5 w-3.5" />
              <span>Explorer toute la galerie →</span>
            </Link>
          </div>

          {statusMeta.hasGalleryAvailable && chapterPhotos.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {chapterPhotos.map((photo, idx) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setLightboxItem(photo)}
                  className={`group relative overflow-hidden border text-left transition ${
                    idx === 0 ? "sm:col-span-2 aspect-[16/10]" : "aspect-[4/3]"
                  } ${
                    isDarkAtmosphere ? "border-paper/15" : "border-ink/12"
                  }`}
                >
                  <Image
                    src={photo.src}
                    alt={photo.title}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-indigo-night/80 via-transparent to-transparent opacity-80 transition group-hover:opacity-95" />
                  <div className="absolute inset-x-0 bottom-0 p-5 text-paper">
                    <p className="font-display text-xl font-light">
                      {photo.title}
                    </p>
                    {photo.caption && (
                      <p className="mt-1 text-xs text-paper/75">
                        {photo.caption}
                      </p>
                    )}
                  </div>
                </button>
              ))}
            </div>
          ) : (
            /* Poetic Emotional Waiting Sanctuary — Never an empty/broken page */
            <div
              className={`relative overflow-hidden border p-8 sm:p-14 ${
                isDarkAtmosphere
                  ? "border-brass/35 bg-paper/[0.03]"
                  : "border-brass/35 bg-paper"
              }`}
            >
              <div className="mx-auto max-w-2xl text-center">
                <Sparkles
                  className={`mx-auto h-6 w-6 ${
                    isDarkAtmosphere ? "text-brass-glow" : "text-brass-deep"
                  }`}
                  strokeWidth={1.4}
                />
                <p className="mt-5 font-display text-3xl italic leading-snug sm:text-4xl">
                  « {chapter.waitingMessage} »
                </p>

                {chapter.status === "upcoming" && (
                  <div className="mt-8 flex justify-center">
                    <CountdownDakar
                      variant={isDarkAtmosphere ? "dark" : "light"}
                      compact
                    />
                  </div>
                )}

                <div className="mt-9 flex flex-wrap justify-center gap-3">
                  <Link
                    href="/invitation"
                    className={`px-6 py-3 font-mono text-[11px] uppercase tracking-[0.22em] transition ${
                      isDarkAtmosphere
                        ? "bg-brass text-indigo-night hover:bg-brass-glow"
                        : "bg-indigo-night text-paper hover:bg-brass-deep"
                    }`}
                  >
                    Voir l&apos;invitation
                  </Link>
                  <Link
                    href="/galeries"
                    className={`border px-6 py-3 font-mono text-[11px] uppercase tracking-[0.22em] transition ${
                      isDarkAtmosphere
                        ? "border-paper/30 text-paper hover:border-brass-glow"
                        : "border-ink/25 text-ink hover:border-brass"
                    }`}
                  >
                    Voir la galerie
                  </Link>
                </div>
              </div>
            </div>
          )}

          {/* Related Films Teaser */}
          {chapterFilms.length > 0 && (
            <div className="mt-12 flex flex-col items-start justify-between gap-4 border border-brass/30 p-6 sm:flex-row sm:items-center">
              <div>
                <p
                  className={`font-mono text-[10px] uppercase tracking-[0.26em] ${
                    isDarkAtmosphere ? "text-brass-glow" : "text-brass-deep"
                  }`}
                >
                  Mémoire filmée associée
                </p>
                <p className="mt-1 font-display text-2xl">
                  {chapterFilms[0].title}
                </p>
              </div>
              <Link
                href="/films"
                className="font-mono text-[11px] uppercase tracking-[0.22em] underline underline-offset-4"
              >
                Ouvrir la salle de cinéma →
              </Link>
            </div>
          )}
        </div>

        {/* Chapter Pagination */}
        <div
          className={`mt-20 flex flex-col justify-between gap-4 border-t pt-8 sm:flex-row sm:items-center ${
            isDarkAtmosphere ? "border-paper/15" : "border-ink/12"
          }`}
        >
          {prevChapter ? (
            <Link
              href={`/chapitres/${prevChapter.slug}`}
              className="group inline-flex items-center gap-3"
            >
              <ArrowLeft className="h-4 w-4 text-brass transition-transform group-hover:-translate-x-1" />
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-[0.22em] opacity-65">
                  Chapitre précédent
                </span>
                <span className="font-display text-2xl">
                  {prevChapter.romanNumeral}. {prevChapter.title}
                </span>
              </div>
            </Link>
          ) : (
            <div />
          )}

          {nextChapter && (
            <Link
              href={`/chapitres/${nextChapter.slug}`}
              className="group inline-flex items-center gap-3 text-right"
            >
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-[0.22em] opacity-65">
                  Chapitre suivant
                </span>
                <span className="font-display text-2xl">
                  {nextChapter.romanNumeral}. {nextChapter.title}
                </span>
              </div>
              <ArrowRight className="h-4 w-4 text-brass transition-transform group-hover:translate-x-1" />
            </Link>
          )}
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-indigo-night/95 p-4 backdrop-blur-md sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl border border-paper/15 bg-indigo-night text-paper"
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Fermer l'aperçu"
              className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center border border-paper/25 bg-indigo-night/80 text-paper hover:border-brass-glow hover:text-brass-glow"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative aspect-[16/10] w-full bg-black/40">
              <Image
                src={lightboxItem.src}
                alt={lightboxItem.title}
                fill
                sizes="95vw"
                className="object-contain"
              />
            </div>

            <div className="flex flex-col justify-between gap-4 border-t border-paper/15 p-5 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-display text-2xl text-paper">
                  {lightboxItem.title}
                </h3>
                {lightboxItem.anecdote && (
                  <p className="mt-1 text-xs italic text-paper/75">
                    {lightboxItem.anecdote}
                  </p>
                )}
              </div>
              {lightboxItem.allowDownload && chapter.allowDownloads && (
                <a
                  href={lightboxItem.src}
                  download
                  className="inline-flex shrink-0 items-center gap-2 border border-brass/60 px-4 py-2 font-mono text-[10.5px] uppercase tracking-[0.2em] text-brass-glow hover:bg-brass hover:text-indigo-night"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Télécharger</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
