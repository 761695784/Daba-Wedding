"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Feather,
  Images,
  MapPin,
  Play,
  Sparkles,
} from "lucide-react";
import { CountdownDakar } from "@/components/shared/CountdownDakar";
import { HeroCountdownCard } from "@/components/home/HeroCountdownCard";
import { GoldDustCanvas } from "@/components/home/GoldDustCanvas";
import { KeepsakeScrollStage } from "@/components/home/KeepsakeScrollStage";
import { HeartRevealStage } from "@/components/immersive/HeartRevealStage";
import { LuxuryRedBackdrop } from "@/components/immersive/LuxuryRedBackdrop";
import { GalleryShowcaseBand } from "@/components/immersive/GalleryShowcaseBand";
import { PhotoBook3D } from "@/components/immersive/PhotoBook3D";
import { Carousel360 } from "@/components/immersive/Carousel360";
import { ReceptionDeck3D } from "@/components/immersive/ReceptionDeck3D";
import { InlineEnvelopeAct } from "@/components/immersive/InlineEnvelopeAct";
import {
  ImmersiveModals,
  type InlineModalType,
} from "@/components/immersive/QuickActionModal";
import { useWeddingStore } from "@/components/providers/WeddingStoreProvider";
import { WEDDING_VENUE_MAPS } from "@/lib/data/demo-data";
import type { MediaItem } from "@/types/wedding";

const EASE_EXPO = [0.16, 1, 0.3, 1] as const;

const HERO_SLIDES = [
  {
    src: "/media/mairie/mairie-37.jpg",
    alt: "Daniel Dione portant Daba Diarra dans ses bras",
    objectPosition: "object-[50%_20%]",
    caption: "La joie du oui",
  },
  {
    src: "/media/mairie/mairie-14.jpg",
    alt: "Portrait radieux de Daba Diarra et Daniel Dione",
    objectPosition: "object-[50%_14%]",
    caption: "Complicité à la mairie",
  },
  {
    src: "/media/dote/dote-02.jpg",
    alt: "Regard complice de Daba et Daniel lors de la dot",
    objectPosition: "object-[50%_15%]",
    caption: "L'union des familles",
  },
  {
    src: "/media/mairie/mairie-25.jpg",
    alt: "Daba et Daniel souriants côte à côte",
    objectPosition: "object-[50%_16%]",
    caption: "Deux cœurs unis",
  },
];

const STORY_RAIL = [
  { id: "acte-ouverture", label: "Ouverture" },
  { id: "coeur-complice", label: "Le Cœur" },
  { id: "histoire", label: "Histoire" },
  { id: "ecrin", label: "L'Écrin" },
  { id: "chapitre-dot", label: "I · La Dot" },
  { id: "chapitre-civil", label: "II · Mairie" },
  { id: "vitrine-galerie", label: "Galerie" },
  { id: "chapitre-eglise", label: "III · Église" },
  { id: "chapitre-reception", label: "IV · Réception" },
  { id: "invitation-3d", label: "Invitation" },
];

export function HomeExperience() {
  const { data } = useWeddingStore();
  const { couple, settings, storyMilestones, coupleQuestions, media } = data;

  const [heroSlideIdx, setHeroSlideIdx] = useState(0);
  const [spotlight, setSpotlight] = useState({ x: 52, y: 46 });
  const [storyIdx, setStoryIdx] = useState(0);
  const [questionIdx, setQuestionIdx] = useState(0);
  const [lightboxPhoto, setLightboxPhoto] = useState<MediaItem | null>(null);
  const [activeModal, setActiveModal] = useState<InlineModalType>(null);

  // Smooth 4-photo crossfade carousel in Hero
  useEffect(() => {
    const id = window.setInterval(() => {
      setHeroSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5200);
    return () => window.clearInterval(id);
  }, []);

  const publishedMedia = media.filter((m) => m.isPublished);
  const publishedStory = storyMilestones
    .filter((m) => m.isPublished)
    .sort((a, b) => a.order - b.order);
  const publishedQuestions = coupleQuestions
    .filter((q) => q.isPublished)
    .sort((a, b) => a.order - b.order);

  // Historic complicity photo for the Opening Red Heart (Section 2)
  const heartComplicityPhoto =
    publishedMedia.find((m) => m.id === "mairie-03") ??
    publishedMedia.find((m) => m.id === "mairie-14") ??
    publishedMedia[0];

  // Real Dowry collection (5 real photos + official wedding poster closing plate)
  const doteReal = publishedMedia.filter((m) => m.chapterSlug === "la-dot");
  const posterMedia = publishedMedia.find((m) => m.id === "affiche-officielle");
  const dotBookPhotos = posterMedia ? [...doteReal, posterMedia] : doteReal;

  // Real Mairie collection
  const allMairiePhotos = publishedMedia.filter(
    (m) => m.chapterSlug === "mariage-civil"
  );
  const featuredMairieRing = allMairiePhotos
    .filter((m) => m.featured)
    .slice(0, 10);

  // Curated 16 real photos for the prominent live Gallery Showcase Band
  const galleryShowcasePhotos = [
    ...doteReal,
    ...allMairiePhotos.filter((m) => m.featured),
    ...allMairiePhotos.slice(0, 8),
  ].slice(0, 16);

  // Joyful real photos preview deck for Reception
  const receptionDeckPhotos = [
    allMairiePhotos.find((m) => m.id === "mairie-37"),
    allMairiePhotos.find((m) => m.id === "mairie-14"),
    allMairiePhotos.find((m) => m.id === "mairie-25"),
    allMairiePhotos.find((m) => m.id === "mairie-42"),
  ].filter((m): m is MediaItem => Boolean(m));

  const currentStory = publishedStory[storyIdx] ?? publishedStory[0];
  const currentQuestion =
    publishedQuestions[questionIdx] ?? publishedQuestions[0];

  const handleHeroPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setSpotlight({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  const activeHeroSlide = HERO_SLIDES[heroSlideIdx] ?? HERO_SLIDES[0];

  return (
    <div className="relative bg-blanc text-encre">
      {/* Discreet Floating Story Progress Rail (Desktop) */}
      <aside
        aria-label="Navigation rapide des actes"
        className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-3 xl:flex"
      >
        {STORY_RAIL.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className="group flex items-center gap-2.5"
          >
            <span className="rounded-full bg-bordeaux-nuit/85 px-2.5 py-0.5 text-[10px] uppercase tracking-[0.16em] text-champagne-clair opacity-0 backdrop-blur-sm transition group-hover:opacity-100">
              {item.label}
            </span>
            <span className="h-2.5 w-2.5 rounded-full border border-champagne-clair/75 bg-bordeaux-nuit/55 transition group-hover:scale-125 group-hover:bg-champagne-clair" />
          </a>
        ))}
      </aside>

      {/* =====================================================================
          ACTE I — HERO LUMINEUX À 4 PHOTOS DÉFILANTES + MOBILE IMPECCABLE
         ===================================================================== */}
      <section
        id="acte-ouverture"
        onPointerMove={handleHeroPointerMove}
        className="on-dark relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-bordeaux-nuit text-blanc"
      >
        {/* 4-Photo Crystal-Clear Crossfade Slideshow (Faces Stay Bright & Vibrant!) */}
        <div className="pointer-events-none absolute inset-0">
          <AnimatePresence mode="sync">
            <motion.div
              key={activeHeroSlide.src}
              initial={{ opacity: 0, scale: 1.06 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <Image
                src={activeHeroSlide.src}
                alt={activeHeroSlide.alt}
                fill
                priority
                sizes="100vw"
                className={`object-cover ${activeHeroSlide.objectPosition}`}
              />
            </motion.div>
          </AnimatePresence>

          {/* Balanced Selective Vignettes: Protects text readability while keeping Daba & Daniel BRIGHT & CLEAR */}
          <div
            aria-hidden="true"
            className="absolute inset-0 hidden lg:block"
            style={{
              background:
                "linear-gradient(96deg, rgba(42,6,14,0.78) 0%, rgba(42,6,14,0.42) 38%, rgba(42,6,14,0.08) 66%, rgba(42,6,14,0.34) 100%)",
            }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 lg:hidden"
            style={{
              background:
                "linear-gradient(180deg, rgba(38,6,13,0.62) 0%, rgba(38,6,13,0.12) 28%, rgba(38,6,13,0.32) 55%, rgba(42,6,14,0.88) 88%, rgba(42,6,14,0.96) 100%)",
            }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(35,5,11,0.42) 0%, transparent 22%, transparent 66%, rgba(42,6,14,0.82) 100%)",
            }}
          />
        </div>

        {/* Interactive Warm Golden Halo + Subtle Dust */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 mix-blend-soft-light"
          style={{
            background: `radial-gradient(38vmax 38vmax at ${spotlight.x}% ${spotlight.y}%, rgba(243,217,177,0.34), transparent 68%)`,
          }}
        />
        <GoldDustCanvas className="opacity-55" />

        {/* Foreground Shell — Clean Mobile Padding (ZERO Overlap with Fixed Header!) */}
        <div className="shell relative z-20 flex flex-1 flex-col justify-between pb-8 pt-24 sm:pb-10 sm:pt-28 lg:pt-[calc(var(--header-h)+2rem)]">
          {/* Top Whisper Strip */}
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-blanc/20 pb-3 text-[10.5px] uppercase tracking-[0.2em] text-champagne-clair drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)] sm:text-xs">
            <span>{settings.weddingDateDisplay}</span>
            <span className="hidden sm:inline">
              Église Universelle Parcelles · Notre Dame du Liban
            </span>
          </div>

          {/* Mobile Photo Breathing Window + Center Grid */}
          <div className="my-auto grid items-end gap-8 py-6 pt-28 sm:pt-20 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-center lg:py-4">
            {/* Left Names + CTAs */}
            <div>
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: EASE_EXPO }}
                className="script text-3xl text-champagne-clair drop-shadow-[0_3px_12px_rgba(0,0,0,0.7)] sm:text-5xl"
              >
                L&apos;union de
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.85, ease: EASE_EXPO }}
                className="t-hero mt-1 font-medium text-blanc drop-shadow-[0_6px_24px_rgba(0,0,0,0.65)]"
              >
                <span className="block">{couple.brideFullName}</span>
                <span className="block">
                  <em className="italic text-champagne-clair">&amp;</em>{" "}
                  {couple.groomFullName}
                </span>
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.8, ease: EASE_EXPO }}
                className="mt-6 flex flex-wrap items-center gap-2.5 sm:mt-8 sm:gap-3"
              >
                <a href="#invitation-3d" className="btn btn-primary text-sm">
                  Ouvrir l&apos;invitation
                </a>
                <Link href="/galeries" className="btn btn-ghost text-sm">
                  <Images className="h-4 w-4" />
                  <span>Voir la galerie</span>
                </Link>
                <button
                  type="button"
                  onClick={() => setActiveModal("guestbook")}
                  className="btn btn-ghost text-sm"
                >
                  Livre d&apos;or
                </button>
              </motion.div>
            </div>

            {/* Right: Haute Couture Glass-and-Gold Countdown Centerpiece */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.85, ease: EASE_EXPO }}
              className="w-full lg:justify-self-end lg:max-w-[26.5rem]"
            >
              <HeroCountdownCard />
            </motion.div>
          </div>

          {/* Bottom Bar: Scroll Whisper + 4-Photo Slideshow Dots */}
          <div className="mt-4 flex flex-col items-start justify-between gap-3 border-t border-blanc/20 pt-4 sm:flex-row sm:items-center">
            <p className="flex items-center gap-3 text-xs text-champagne-clair/90">
              <span className="relative block h-px w-10 overflow-hidden bg-blanc/25">
                <span className="animate-glisse absolute inset-y-0 left-0 w-1/2 bg-champagne-clair" />
              </span>
              <span>Défilez pour ouvrir le cœur et vivre chaque chapitre</span>
            </p>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                {HERO_SLIDES.map((sl, i) => (
                  <button
                    key={sl.src}
                    type="button"
                    onClick={() => setHeroSlideIdx(i)}
                    aria-label={`Photo d'accueil ${i + 1} : ${sl.caption}`}
                    className={`h-2 rounded-full transition-all ${
                      i === heroSlideIdx
                        ? "w-8 bg-champagne-clair"
                        : "w-2 bg-blanc/40 hover:bg-blanc/75"
                    }`}
                  />
                ))}
              </div>
              <span className="hidden text-xs text-champagne-clair/90 md:inline">
                {activeHeroSlide.caption}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2 — LE CŒUR ROUGE QUI S'OUVRE SUR FOND BLANC PUR
         ===================================================================== */}
      {heartComplicityPhoto && (
        <HeartRevealStage
          photo={heartComplicityPhoto}
          onOpenLightbox={(p) => setLightboxPhoto(p)}
        />
      )}

      {/* =====================================================================
          SECTION 3 — LEUR HISTOIRE & DEUX REGARDS (SEUL ESPACE NARRATIF)
         ===================================================================== */}
      <section
        id="histoire"
        className="scroll-mt-20 border-t border-bordeaux/8 bg-ivoire py-24 md:py-36"
      >
        <div className="shell">
          <div className="mx-auto max-w-2xl text-center">
            <p className="script text-4xl text-bordeaux sm:text-5xl">
              Leur histoire
            </p>
            <h2 className="t-1 mt-1 text-encre">
              Daba <em className="italic text-bordeaux">&amp;</em> Daniel
            </h2>
          </div>

          {currentStory && (
            <div className="mx-auto mt-14 max-w-5xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStory.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.45, ease: EASE_EXPO }}
                  className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12"
                >
                  <div className="lg:col-span-6">
                    {currentStory.imageUrl && (
                      <div className="relative aspect-[4/4.4] w-full overflow-hidden rounded-[2rem] shadow-[0_24px_65px_rgba(80,34,18,0.16)] sm:aspect-[4/3.8]">
                        <Image
                          src={currentStory.imageUrl}
                          alt={currentStory.title}
                          fill
                          sizes="(min-width: 1024px) 44vw, 95vw"
                          className="object-cover object-top"
                        />
                      </div>
                    )}
                  </div>

                  <div className="lg:col-span-6">
                    <span className="text-xs uppercase tracking-[0.24em] text-taupe">
                      0{storyIdx + 1} / 0{publishedStory.length} ·{" "}
                      {currentStory.periodLabel}
                    </span>
                    <h3 className="t-2 mt-3 text-encre">
                      {currentStory.title}
                    </h3>
                    <p className="mt-5 font-display text-xl italic leading-relaxed text-brun sm:text-2xl">
                      {currentStory.narrative}
                    </p>

                    <div className="mt-8 flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          setStoryIdx(
                            (storyIdx - 1 + publishedStory.length) %
                              publishedStory.length
                          )
                        }
                        aria-label="Moment précédent"
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-bordeaux/25 bg-blanc text-bordeaux transition hover:bg-bordeaux hover:text-blanc"
                      >
                        <ChevronLeft className="h-5 w-5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setStoryIdx((storyIdx + 1) % publishedStory.length)
                        }
                        aria-label="Moment suivant"
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-bordeaux/25 bg-blanc text-bordeaux transition hover:bg-bordeaux hover:text-blanc"
                      >
                        <ChevronRight className="h-5 w-5" />
                      </button>
                      <div className="ml-2 flex gap-1.5">
                        {publishedStory.map((s, idx) => (
                          <button
                            key={s.id}
                            type="button"
                            onClick={() => setStoryIdx(idx)}
                            aria-label={s.title}
                            className={`h-2 rounded-full transition-all ${
                              idx === storyIdx
                                ? "w-7 bg-bordeaux"
                                : "w-2 bg-bordeaux/20"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          )}

          {/* Dual Perspectives Mirror */}
          {currentQuestion && (
            <div className="mx-auto mt-20 max-w-5xl rounded-[2.2rem] bg-blanc p-7 shadow-[0_18px_50px_rgba(80,34,18,0.06)] sm:p-11">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-bordeaux/10 pb-5">
                <p className="font-display text-2xl text-encre sm:text-3xl">
                  {currentQuestion.question}
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setQuestionIdx(
                        (questionIdx - 1 + publishedQuestions.length) %
                          publishedQuestions.length
                      )
                    }
                    aria-label="Question précédente"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-bordeaux/20 text-bordeaux hover:bg-bordeaux hover:text-blanc"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <span className="text-xs tracking-[0.18em] text-taupe">
                    {questionIdx + 1}/{publishedQuestions.length}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setQuestionIdx(
                        (questionIdx + 1) % publishedQuestions.length
                      )
                    }
                    aria-label="Question suivante"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-bordeaux/20 text-bordeaux hover:bg-bordeaux hover:text-blanc"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="mt-7 grid grid-cols-1 gap-8 md:grid-cols-2">
                <div className="flex items-start gap-4">
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border-2 border-champagne">
                    <Image
                      src={couple.bridePortrait}
                      alt="Daba Diarra"
                      fill
                      sizes="64px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div>
                    <span className="script text-3xl text-bordeaux">Daba</span>
                    <p className="mt-1 font-display text-lg italic leading-relaxed text-encre">
                      « {currentQuestion.dabaAnswer.text} »
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 md:border-l md:border-bordeaux/10 md:pl-8">
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border-2 border-champagne">
                    <Image
                      src={couple.groomPortrait}
                      alt="Daniel Dione"
                      fill
                      sizes="64px"
                      className="object-cover object-[22%_14%] scale-125"
                    />
                  </div>
                  <div>
                    <span className="script text-3xl text-bordeaux">
                      Daniel
                    </span>
                    <p className="mt-1 font-display text-lg italic leading-relaxed text-encre">
                      « {currentQuestion.danielAnswer.text} »
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* =====================================================================
          SECTION 4 (DÉPLACÉE JUSTE AVANT LA DOT!) — L'ÉCRIN QUI SE DÉNOUE
         ===================================================================== */}
      <div id="ecrin">
        <KeepsakeScrollStage />
      </div>

      {/* =====================================================================
          CHAPITRE I — LA DOT : LE LIVRE PHOTO 3D
         ===================================================================== */}
      <section
        id="chapitre-dot"
        className="scroll-mt-16 overflow-hidden bg-ivoire py-24 md:py-32"
      >
        <div className="shell">
          <div className="mb-12 text-center">
            <p className="script text-4xl text-bordeaux sm:text-5xl">
              Chapitre I
            </p>
            <h2 className="t-1 mt-1 text-encre">
              La Dot &amp;{" "}
              <em className="italic text-bordeaux">l&apos;Union des Familles</em>
            </h2>
          </div>

          <PhotoBook3D
            photos={dotBookPhotos}
            onOpenLightbox={(p) => setLightboxPhoto(p)}
          />
        </div>
      </section>

      {/* =====================================================================
          CHAPITRE II — LA MAIRIE : CARROUSEL 360° 3D + 2 VIDÉOS (FILIGRANÉ)
         ===================================================================== */}
      <section
        id="chapitre-civil"
        className="on-dark scroll-mt-16 relative overflow-hidden bg-maison-nuit py-24 text-blanc md:py-32"
      >
        <LuxuryRedBackdrop variant="nuit" />
        <GoldDustCanvas className="opacity-50" />
        <div className="shell relative z-10">
          <div className="mb-10 text-center">
            <p className="script text-4xl text-champagne-clair sm:text-5xl">
              Chapitre II
            </p>
            <h2 className="t-1 mt-1 text-blanc">
              Le Mariage <em className="italic text-champagne-clair">Civil</em>
            </h2>
            <p className="mt-2 text-xs uppercase tracking-[0.24em] text-champagne-clair/85">
              Centre d&apos;État Civil · Parcelles Assainies, Dakar
            </p>
          </div>

          <Carousel360
            photos={featuredMairieRing}
            onOpenLightbox={(p) => setLightboxPhoto(p)}
          />

          {/* Real Playable Mairie Videos */}
          <div className="mx-auto mt-14 max-w-5xl">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
              {[
                {
                  modal: "cinema1" as const,
                  title: "Film de la Mairie · I",
                  poster: "/media/mairie/mairie-37.jpg",
                },
                {
                  modal: "cinema2" as const,
                  title: "Film de la Mairie · II",
                  poster: "/media/mairie/mairie-55.jpg",
                },
                {
                  modal: "cinema3" as const,
                  title: "Film de la Mairie · III",
                  poster: "/media/mairie/mairie-12.jpg",
                },
              ].map((vid) => (
                <button
                  key={vid.modal}
                  type="button"
                  onClick={() => setActiveModal(vid.modal)}
                  className="group relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-champagne-clair/40 bg-bordeaux-nuit text-left shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
                >
                  <Image
                    src={vid.poster}
                    alt={vid.title}
                    fill
                    sizes="(min-width: 640px) 30vw, 92vw"
                    className="object-cover object-top opacity-80 transition duration-700 group-hover:scale-105 group-hover:opacity-95"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-bordeaux-nuit/90 via-bordeaux-nuit/20 to-transparent" />
                  <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-champagne-clair/80 bg-bordeaux-nuit/65 text-champagne-clair backdrop-blur-md transition duration-500 group-hover:scale-110 group-hover:bg-blanc group-hover:text-bordeaux">
                    <Play className="ml-0.5 h-5 w-5" />
                  </span>
                  <div className="absolute inset-x-0 bottom-0 p-4">
                    <p className="font-display text-xl italic text-blanc">
                      {vid.title}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          VITRINE GALERIE INCONTOURNABLE — DONNE ENVIE DE VIVRE LES 69 PHOTOS !
         ===================================================================== */}
      <GalleryShowcaseBand
        photos={galleryShowcasePhotos}
        onOpenLightbox={(p) => setLightboxPhoto(p)}
      />

      {/* =====================================================================
          CHAPITRE III — L'ÉGLISE : AFFICHE OFFICIELLE (FOND ROUGE FILIGRANÉ)
         ===================================================================== */}
      <section
        id="chapitre-eglise"
        className="on-dark scroll-mt-16 relative overflow-hidden bg-maison-bordeaux py-24 text-blanc md:py-32"
      >
        <LuxuryRedBackdrop variant="bordeaux" />
        <div className="shell relative z-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="flex justify-center lg:col-span-6">
              <button
                type="button"
                onClick={() => posterMedia && setLightboxPhoto(posterMedia)}
                className="group relative aspect-[3/4] w-full max-w-[430px] overflow-hidden rounded-t-[13rem] rounded-b-[2rem] border-2 border-champagne-clair/65 bg-bordeaux-nuit shadow-[0_32px_90px_rgba(32,4,9,0.55)] transition duration-500 hover:-translate-y-2"
              >
                <Image
                  src="/media/affiche-mariage.jpeg"
                  alt="Affiche officielle du mariage de Daniel et Daba — 16 Janvier à l'Église Universelle Parcelles"
                  fill
                  sizes="(min-width: 1024px) 430px, 90vw"
                  className="object-cover transition duration-1000 group-hover:scale-[1.03]"
                />
              </button>
            </div>

            <div className="text-center lg:col-span-6 lg:text-left">
              <p className="script text-4xl text-champagne-clair sm:text-5xl">
                Chapitre III · À venir
              </p>
              <h2 className="t-1 mt-1 text-blanc">
                Le Mariage{" "}
                <em className="italic text-champagne-clair">Religieux</em>
              </h2>

              <div className="mt-7 inline-flex flex-col items-center gap-2.5 rounded-2xl border border-champagne-clair/35 bg-bordeaux-nuit/40 px-6 py-5 backdrop-blur-sm lg:items-start">
                <p className="font-display text-2xl text-blanc sm:text-3xl">
                  Samedi 16 janvier 2027 · 16h00
                </p>
                <a
                  href={WEDDING_VENUE_MAPS.eglise}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-champagne-clair underline decoration-champagne-clair/45 underline-offset-4 transition hover:text-blanc"
                >
                  <MapPin className="h-4 w-4 shrink-0" />
                  <span>Église Universelle Parcelles, Dakar</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                </a>
              </div>

              <p className="script mt-8 text-3xl text-champagne-clair sm:text-4xl">
                « Genèse 2 : 18 »
              </p>

              <div className="mt-6 flex flex-wrap justify-center gap-3 lg:justify-start">
                <a
                  href={WEDDING_VENUE_MAPS.eglise}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary text-sm"
                >
                  <MapPin className="h-4 w-4" />
                  <span>Itinéraire vers l&apos;Église</span>
                </a>
                <p className="inline-flex items-center gap-2 rounded-full border border-blanc/25 bg-bordeaux-nuit/30 px-4 py-2 text-xs text-blanc/85 backdrop-blur-sm">
                  <Sparkles className="h-3.5 w-3.5 text-champagne-clair" />
                  <span>L&apos;album s&apos;ouvrira ici dès la bénédiction</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          CHAPITRE IV — LA RÉCEPTION : NOTRE DAME DU LIBAN (FOND ROUGE FILIGRANÉ)
         ===================================================================== */}
      <section
        id="chapitre-reception"
        className="on-dark scroll-mt-16 relative overflow-hidden bg-maison-nuit py-24 text-blanc md:py-32"
      >
        <LuxuryRedBackdrop variant="nuit" />
        <GoldDustCanvas className="opacity-45" />
        <div className="shell relative z-10">
          <div className="mb-14 text-center">
            <p className="script text-4xl text-champagne-clair sm:text-5xl">
              Chapitre IV · À venir
            </p>
            <h2 className="t-1 mt-1 text-blanc">
              Salle{" "}
              <em className="italic text-champagne-clair">
                Notre Dame du Liban
              </em>
            </h2>
            <p className="mt-2 text-xs uppercase tracking-[0.24em] text-champagne-clair/85">
              Samedi 16 janvier 2027 · Réception &amp; Célébration
            </p>
            <div className="mt-5 flex justify-center">
              <a
                href={WEDDING_VENUE_MAPS.reception}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-champagne-clair/45 bg-bordeaux-nuit/50 px-5 py-2.5 text-xs font-medium text-champagne-clair backdrop-blur-sm transition hover:bg-blanc hover:text-bordeaux"
              >
                <MapPin className="h-3.5 w-3.5" />
                <span>Localisation · Salle Notre Dame du Liban</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>

          <ReceptionDeck3D
            photos={receptionDeckPhotos}
            onOpenLightbox={(p) => setLightboxPhoto(p)}
            onOpenCinema={() => setActiveModal("cinema1")}
          />
        </div>
      </section>

      {/* =====================================================================
          ACTE FINAL — ENVELOPPE 3D, COMPTE À REBOURS & GESTES (FOND FILIGRANÉ)
         ===================================================================== */}
      <section
        id="invitation-3d"
        className="on-dark scroll-mt-16 relative overflow-hidden bg-maison-bordeaux py-24 text-blanc md:py-32"
      >
        <LuxuryRedBackdrop variant="bordeaux" />
        <div className="shell relative z-10">
          <div className="mb-12 text-center">
            <p className="script text-4xl text-champagne-clair sm:text-5xl">
              Votre invitation
            </p>
            <h2 className="t-1 mt-1 text-blanc">16 Janvier 2027 · 16h00</h2>
          </div>

          <InlineEnvelopeAct />

          <div className="mt-16 flex justify-center">
            <CountdownDakar variant="dark" />
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-3.5">
            <Link href="/galeries" className="btn btn-primary">
              <Images className="h-4 w-4" />
              <span>Voir la galerie</span>
            </Link>
            <button
              type="button"
              onClick={() => setActiveModal("guestbook")}
              className="btn btn-ghost"
            >
              <Feather className="h-4 w-4" />
              <span>Livre d&apos;or</span>
            </button>
            <Link href="/films" className="btn btn-ghost">
              <Play className="h-4 w-4" />
              <span>Les films</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Universal Fullscreen Lightbox + Inline Modals */}
      <ImmersiveModals
        lightboxPhoto={lightboxPhoto}
        allPhotos={publishedMedia}
        onCloseLightbox={() => setLightboxPhoto(null)}
        onSelectLightboxPhoto={(p) => setLightboxPhoto(p)}
        activeModal={activeModal}
        onCloseModal={() => setActiveModal(null)}
      />
    </div>
  );
}
