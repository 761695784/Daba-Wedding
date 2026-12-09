"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Pause,
  Play,
  Share2,
  Sparkles,
  X,
} from "lucide-react";
import { DemoWatermarkTag } from "@/components/shared/DemoWatermarkTag";
import { useWeddingStore } from "@/components/providers/WeddingStoreProvider";

export function EditorialGallery() {
  const { data } = useWeddingStore();
  const [filter, setFilter] = useState<string>("all");
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const [slideshow, setSlideshow] = useState(false);
  const [shareFeedback, setShareFeedback] = useState<string | null>(null);
  const touchStartX = useRef<number | null>(null);

  const publishedMedia = data.media
    .filter((m) => m.isPublished)
    .sort((a, b) => a.order - b.order);

  const filtered =
    filter === "all"
      ? publishedMedia
      : filter === "featured"
        ? publishedMedia.filter((m) => m.featured)
        : publishedMedia.filter((m) => m.chapterSlug === filter);

  const activeItem = activeIdx !== null ? filtered[activeIdx] : null;

  const goPrev = useCallback(() => {
    setActiveIdx((prev) => {
      if (prev === null || filtered.length === 0) return null;
      return prev === 0 ? filtered.length - 1 : prev - 1;
    });
  }, [filtered.length]);

  const goNext = useCallback(() => {
    setActiveIdx((prev) => {
      if (prev === null || filtered.length === 0) return null;
      return prev === filtered.length - 1 ? 0 : prev + 1;
    });
  }, [filtered.length]);

  // Keyboard controls for lightbox
  useEffect(() => {
    if (activeIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveIdx(null);
        setSlideshow(false);
      } else if (e.key === "ArrowLeft") {
        goPrev();
      } else if (e.key === "ArrowRight") {
        goNext();
      } else if (e.key === " ") {
        e.preventDefault();
        setSlideshow((s) => !s);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIdx, goPrev, goNext]);

  // Auto-advancing cinematic diaporama
  useEffect(() => {
    if (!slideshow || activeIdx === null) return;
    const id = window.setInterval(goNext, 4200);
    return () => window.clearInterval(id);
  }, [slideshow, activeIdx, goNext]);

  const handleShare = async () => {
    if (!activeItem) return;
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({
          title: `${activeItem.title} — Daba & Daniel`,
          url,
        });
      } else {
        await navigator.clipboard.writeText(url);
        setShareFeedback("Lien copié");
        window.setTimeout(() => setShareFeedback(null), 2200);
      }
    } catch {
      // user cancelled share
    }
  };

  return (
    <div className="min-h-screen bg-paper-grain pb-24 pt-28 sm:pt-36">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Editorial Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-ink/12 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.34em] text-brass-deep">
              Portfolio &amp; Albums du Mariage
            </p>
            <h1 className="mt-4 font-display text-5xl font-light text-ink sm:text-7xl">
              Galeries Photographiques
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
              Une mise en scène éditoriale pensée pour accueillir des centaines
              de photographies en respectant chaque cadrage original, portrait
              ou paysage. Les images actuelles sont des visuels temporaires
              prêts à être remplacés depuis{" "}
              <Link href="/admin" className="underline underline-offset-2">
                l&apos;atelier
              </Link>
              .
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              if (filtered.length > 0) {
                setActiveIdx(0);
                setSlideshow(true);
              }
            }}
            className="btn btn-primary shrink-0"
          >
            <Play className="h-3.5 w-3.5" />
            <span>Lancer le diaporama</span>
          </button>
        </div>

        {/* Ceremony Filter Bar */}
        <div className="mt-8 flex flex-wrap items-center gap-2">
          {[
            { key: "all", label: `Tout (${publishedMedia.length})` },
            { key: "featured", label: "Mises en avant" },
            ...data.chapters
              .filter((c) => c.status !== "draft")
              .map((c) => ({
                key: c.slug,
                label: `${c.romanNumeral}. ${c.title}`,
              })),
          ].map((tab) => {
            const selected = filter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => {
                  setFilter(tab.key);
                  setActiveIdx(null);
                }}
                className={`rounded-full px-4 py-2 text-xs font-medium transition ${
                  selected
                    ? "bg-bordeaux text-blanc shadow-sm"
                    : "bg-ivoire text-brun hover:bg-sable hover:text-bordeaux"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Magazine Editorial Asymmetric Grid */}
        {filtered.length === 0 ? (
          <div className="mt-14 border border-brass/35 bg-paper p-12 text-center">
            <Sparkles className="mx-auto h-6 w-6 text-brass-deep" />
            <p className="mt-4 font-display text-3xl italic text-ink">
              Aucun cliché publié pour ce filtre pour le moment.
            </p>
            <p className="mt-2 text-xs text-ink-muted">
              Importez de nouvelles photographies dans l&apos;administration
              pour les voir apparaître instantanément ici.
            </p>
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-12">
            {filtered.map((item, idx) => {
              // Intentional editorial rhythm preserving landscape & portrait ratios
              const layoutClass =
                item.aspect === "portrait"
                  ? "lg:col-span-4 aspect-[3/4]"
                  : idx % 5 === 0
                    ? "lg:col-span-8 aspect-[16/10]"
                    : "lg:col-span-6 aspect-[4/3]";

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`group relative overflow-hidden rounded-3xl bg-ivoire text-left shadow-[0_18px_50px_rgba(80,34,18,0.08)] focus-visible:outline-brass ${layoutClass}`}
                >
                  <Image
                    src={item.src}
                    alt={item.title}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-indigo-night/80 via-indigo-night/10 to-transparent opacity-75 transition-opacity duration-500 group-hover:opacity-95" />

                  {item.isDemoMedia && (
                    <div className="absolute right-3 top-3">
                      <DemoWatermarkTag label="Démo" />
                    </div>
                  )}

                  <div className="absolute inset-x-0 bottom-0 p-5 text-paper">
                    <p className="font-mono text-[9.5px] uppercase tracking-[0.24em] text-brass-glow">
                      {item.authorLabel
                        ? `Souvenir d'invité · ${item.authorLabel}`
                        : item.chapterSlug.replace("-", " ")}
                    </p>
                    <p className="mt-1 font-display text-2xl font-light">
                      {item.title}
                    </p>
                    {item.anecdote && (
                      <p className="mt-1.5 line-clamp-2 text-xs italic text-paper/75">
                        {item.anecdote}
                      </p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* ===================================================================
          FULLSCREEN LIGHTBOX & TOUCH/KEYBOARD DIAPORAMA
         =================================================================== */}
      {activeItem && activeIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
            const delta = endX - touchStartX.current;
            if (delta > 50) goPrev();
            if (delta < -50) goNext();
            touchStartX.current = null;
          }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-indigo-night/97 p-4 text-paper backdrop-blur-md sm:p-8"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between gap-4">
            <span className="font-mono text-xs tracking-[0.22em] text-brass-glow">
              {String(activeIdx + 1).padStart(2, "0")} /{" "}
              {String(filtered.length).padStart(2, "0")}
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSlideshow((s) => !s)}
                className="inline-flex items-center gap-1.5 border border-paper/20 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-paper/85 hover:border-brass-glow hover:text-brass-glow"
              >
                {slideshow ? (
                  <>
                    <Pause className="h-3.5 w-3.5" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" />
                    <span>Diaporama</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center gap-1.5 border border-paper/20 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-paper/85 hover:border-brass-glow hover:text-brass-glow"
              >
                <Share2 className="h-3.5 w-3.5" />
                <span>{shareFeedback ?? "Partager"}</span>
              </button>

              {activeItem.allowDownload && (
                <a
                  href={activeItem.src}
                  download
                  className="inline-flex items-center gap-1.5 border border-brass/50 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-brass-glow hover:bg-brass hover:text-indigo-night"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Télécharger</span>
                </a>
              )}

              <button
                type="button"
                onClick={() => {
                  setActiveIdx(null);
                  setSlideshow(false);
                }}
                aria-label="Fermer la galerie plein écran"
                className="flex h-9 w-9 items-center justify-center border border-paper/25 text-paper hover:border-brass-glow hover:text-brass-glow"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Stage */}
          <div className="relative my-4 flex flex-1 items-center justify-center">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Photo précédente"
              className="absolute left-0 z-20 flex h-11 w-11 items-center justify-center border border-paper/20 bg-indigo-night/70 text-paper hover:border-brass-glow hover:text-brass-glow"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="relative h-full max-h-[70vh] w-full max-w-5xl">
              <Image
                src={activeItem.src}
                alt={activeItem.title}
                fill
                sizes="95vw"
                className="object-contain"
              />
            </div>

            <button
              type="button"
              onClick={goNext}
              aria-label="Photo suivante"
              className="absolute right-0 z-20 flex h-11 w-11 items-center justify-center border border-paper/20 bg-indigo-night/70 text-paper hover:border-brass-glow hover:text-brass-glow"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Caption & Anecdote */}
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-display text-2xl font-light text-paper sm:text-3xl">
              {activeItem.title}
            </h2>
            {activeItem.anecdote && (
              <p className="mt-1.5 text-sm italic text-paper/80">
                « {activeItem.anecdote} »
              </p>
            )}
            {activeItem.caption && (
              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.22em] text-paper/55">
                {activeItem.caption}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
