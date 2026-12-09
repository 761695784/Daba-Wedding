"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Feather,
  HeartHandshake,
  Headphones,
} from "lucide-react";
import { CountdownDakar } from "@/components/shared/CountdownDakar";
import { GoldDustCanvas } from "@/components/home/GoldDustCanvas";
import { KeepsakeScrollStage } from "@/components/home/KeepsakeScrollStage";
import { PhotoBook3D } from "@/components/immersive/PhotoBook3D";
import { Carousel360 } from "@/components/immersive/Carousel360";
import { CathedralArchesStage } from "@/components/immersive/CathedralArchesStage";
import { ReceptionDeck3D } from "@/components/immersive/ReceptionDeck3D";
import { InlineEnvelopeAct } from "@/components/immersive/InlineEnvelopeAct";
import {
  ImmersiveModals,
  type InlineModalType,
} from "@/components/immersive/QuickActionModal";
import { useWeddingStore } from "@/components/providers/WeddingStoreProvider";
import type { MediaItem } from "@/types/wedding";

const EASE_EXPO = [0.16, 1, 0.3, 1] as const;

const STORY_RAIL = [
  { id: "acte-ouverture", label: "Ouverture" },
  { id: "ecrin", label: "L'Écrin" },
  { id: "histoire", label: "Histoire" },
  { id: "chapitre-dot", label: "I · La Dot" },
  { id: "chapitre-civil", label: "II · Mairie" },
  { id: "chapitre-eglise", label: "III · Église" },
  { id: "chapitre-reception", label: "IV · Réception" },
  { id: "invitation-3d", label: "Invitation" },
];

export function HomeExperience() {
  const { data, visitorName, setVisitorName } = useWeddingStore();
  const { couple, settings, storyMilestones, coupleQuestions, media, chapters } =
    data;

  const [spotlight, setSpotlight] = useState({ x: 52, y: 46 });
  const [storyIdx, setStoryIdx] = useState(0);
  const [questionIdx, setQuestionIdx] = useState(0);
  const [lightboxPhoto, setLightboxPhoto] = useState<MediaItem | null>(null);
  const [activeModal, setActiveModal] = useState<InlineModalType>(null);

  const publishedMedia = media.filter((m) => m.isPublished);
  const publishedStory = storyMilestones
    .filter((m) => m.isPublished)
    .sort((a, b) => a.order - b.order);
  const publishedQuestions = coupleQuestions
    .filter((q) => q.isPublished)
    .sort((a, b) => a.order - b.order);

  // Curated photo collections per chapter with visual richness
  const dotPhotos = [
    ...publishedMedia.filter((m) => m.chapterSlug === "la-dot"),
    ...publishedMedia.filter((m) => m.id === "med-04" || m.id === "med-09"),
  ];
  const civilPhotos = [
    ...publishedMedia.filter((m) => m.chapterSlug === "mariage-civil"),
    ...publishedMedia.filter(
      (m) => m.id === "med-06" || m.id === "med-08" || m.id === "med-10"
    ),
  ];
  const churchPhotos = [
    ...publishedMedia.filter((m) => m.chapterSlug === "mariage-religieux"),
    ...publishedMedia.filter((m) => m.id === "med-04"),
  ];
  const receptionPhotos = [
    ...publishedMedia.filter((m) => m.chapterSlug === "la-reception"),
    ...publishedMedia.filter((m) => m.id === "med-09" || m.id === "med-06"),
  ];

  const currentStory = publishedStory[storyIdx] ?? publishedStory[0];
  const currentQuestion =
    publishedQuestions[questionIdx] ?? publishedQuestions[0];
  const churchChapter = chapters.find((c) => c.slug === "mariage-religieux");

  const handleHeroPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setSpotlight({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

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
            <span className="rounded-full bg-bordeaux-nuit/80 px-2.5 py-0.5 text-[10px] uppercase tracking-[0.16em] text-champagne-clair opacity-0 backdrop-blur-sm transition group-hover:opacity-100">
              {item.label}
            </span>
            <span className="h-2.5 w-2.5 rounded-full border border-champagne-clair/70 bg-bordeaux-nuit/50 transition group-hover:scale-125 group-hover:bg-champagne-clair" />
          </a>
        ))}
      </aside>

      {/* =====================================================================
          ACTE I — OUVERTURE PURE ÉMOTION (ZÉRO PARAGRAPHE)
         ===================================================================== */}
      <section
        id="acte-ouverture"
        onPointerMove={handleHeroPointerMove}
        className="on-dark relative flex min-h-[650px] h-svh flex-col justify-between overflow-hidden bg-bordeaux-nuit text-blanc"
      >
        <div className="pointer-events-none absolute inset-0">
          <Image
            src="/images/demo/couple-dance.jpg"
            alt="Daba Diarra & Daniel Dione — Ambiance lumineuse"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-58 scale-[1.03]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(108deg, rgba(42,7,14,0.92) 0%, rgba(59,11,19,0.72) 48%, rgba(59,11,19,0.36) 100%)",
            }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(35,6,11,0.7) 0%, transparent 26%, transparent 66%, rgba(59,11,19,0.98) 100%)",
            }}
          />
        </div>

        {/* Interactive Golden Halo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 mix-blend-soft-light"
          style={{
            background: `radial-gradient(42vmax 42vmax at ${spotlight.x}% ${spotlight.y}%, rgba(243,217,177,0.46), transparent 70%)`,
          }}
        />
        <GoldDustCanvas className="opacity-85" />

        <div className="shell relative z-20 flex h-full flex-col justify-between pb-6 pt-[calc(var(--header-h)+1.2rem)] sm:pb-10 lg:pt-[calc(var(--header-h)+2.2rem)]">
          <div className="flex items-center justify-between border-b border-blanc/15 pb-3.5 text-[0.72rem] uppercase tracking-[0.22em] text-champagne-clair/90">
            <span>{settings.weddingDateDisplay}</span>
            <span>{settings.locationShort}</span>
          </div>

          <div className="my-auto grid items-center gap-8 py-2 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)]">
            <div>
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: EASE_EXPO }}
                className="script text-4xl text-champagne-clair sm:text-5xl"
              >
                L&apos;union de
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.9, ease: EASE_EXPO }}
                className="t-hero mt-2 font-medium text-blanc"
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
                transition={{ delay: 0.3, duration: 0.8, ease: EASE_EXPO }}
                className="mt-8 flex flex-wrap items-center gap-3"
              >
                <a href="#invitation-3d" className="btn btn-primary">
                  Ouvrir l&apos;invitation
                </a>
                <button
                  type="button"
                  onClick={() => setActiveModal("rsvp")}
                  className="btn btn-ghost"
                >
                  Confirmer ma présence
                </button>
              </motion.div>
            </div>

            {/* Interactive Ivory Tag */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.85, ease: EASE_EXPO }}
              className="lg:justify-self-end"
            >
              <div className="max-w-[23rem] rounded-2xl border border-champagne-clair/28 bg-bordeaux-nuit/72 p-5 backdrop-blur-md sm:p-6">
                <div className="tag py-3 pl-10 pr-4 [--tag-hole:#3b0b13]">
                  <span className="tag-hole" />
                  <label
                    htmlFor="invite-prenom-hero"
                    className="block text-[0.74rem] text-brun"
                  >
                    Cette page s&apos;ouvre pour
                  </label>
                  <input
                    id="invite-prenom-hero"
                    autoComplete="off"
                    maxLength={28}
                    value={visitorName}
                    onChange={(e) => setVisitorName(e.target.value)}
                    placeholder="votre prénom…"
                    className="script mt-0.5 min-h-11 w-full bg-transparent text-[2.1rem] leading-[1.15] text-encre outline-none placeholder:text-taupe/70"
                  />
                </div>
                <div className="mt-3.5 flex flex-wrap gap-1.5 text-xs">
                  {["Famille Diarra", "Famille Dione", "Aminata"].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setVisitorName(n)}
                      className={`rounded-full border px-3 py-1 transition ${
                        visitorName === n
                          ? "border-champagne-clair bg-champagne-clair/20 text-champagne-clair"
                          : "border-blanc/22 text-blanc/80 hover:border-champagne-clair"
                      }`}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          <div className="flex flex-col items-start justify-between gap-4 border-t border-blanc/15 pt-4 sm:flex-row sm:items-end">
            <CountdownDakar variant="dark" compact />
            <p className="flex items-center gap-3 text-xs text-champagne-clair/90">
              <span className="relative block h-px w-10 overflow-hidden bg-blanc/20">
                <span className="animate-glisse absolute inset-y-0 left-0 w-1/2 bg-champagne-clair" />
              </span>
              <span>Défilez pour vivre chaque chapitre</span>
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================================
          ACTE II — L'ÉCRIN QUI SE DÉNOUE AU DÉFILEMENT
         ===================================================================== */}
      <div id="ecrin">
        <KeepsakeScrollStage />
      </div>

      {/* =====================================================================
          ACTE III — LEUR HISTOIRE & DEUX REGARDS (LE SEUL ESPACE NARRATIF)
         ===================================================================== */}
      <section id="histoire" className="scroll-mt-20 bg-blanc py-24 md:py-36">
        <div className="shell">
          <div className="mx-auto max-w-2xl text-center">
            <p className="script text-4xl text-bordeaux sm:text-5xl">
              Leur histoire
            </p>
            <h2 className="t-1 mt-1 text-encre">
              Daba <em className="italic text-bordeaux">&amp;</em> Daniel
            </h2>
          </div>

          {/* Interactive Illustrated Love Story Card */}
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
                      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2rem] shadow-[0_24px_65px_rgba(80,34,18,0.14)]">
                        <Image
                          src={currentStory.imageUrl}
                          alt={currentStory.title}
                          fill
                          sizes="(min-width: 1024px) 44vw, 95vw"
                          className="object-cover"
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
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-bordeaux/25 text-bordeaux transition hover:bg-bordeaux hover:text-blanc"
                      >
                        <ChevronLeft className="h-5 w-5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setStoryIdx((storyIdx + 1) % publishedStory.length)
                        }
                        aria-label="Moment suivant"
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-bordeaux/25 text-bordeaux transition hover:bg-bordeaux hover:text-blanc"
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

          {/* Compact Dual Perspectives Mirror right inside their story */}
          {currentQuestion && (
            <div className="mx-auto mt-20 max-w-5xl rounded-[2.2rem] bg-ivoire p-7 sm:p-11">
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
                      alt="Daba"
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="script text-3xl text-bordeaux">Daba</span>
                      <Headphones className="h-3.5 w-3.5 text-taupe" />
                    </div>
                    <p className="mt-1 font-display text-lg italic leading-relaxed text-encre">
                      « {currentQuestion.dabaAnswer.text} »
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 md:border-l md:border-bordeaux/10 md:pl-8">
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border-2 border-champagne">
                    <Image
                      src={couple.groomPortrait}
                      alt="Daniel"
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="script text-3xl text-bordeaux">
                        Daniel
                      </span>
                      <Headphones className="h-3.5 w-3.5 text-taupe" />
                    </div>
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
          CHAPITRE I — LA DOT : LE LIVRE PHOTO 3D (PAGES QUI TOURNENT)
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
            photos={dotPhotos}
            onOpenLightbox={(p) => setLightboxPhoto(p)}
          />
        </div>
      </section>

      {/* =====================================================================
          CHAPITRE II — LE MARIAGE CIVIL : CARROUSEL ORBITAL 360° EN 3D
         ===================================================================== */}
      <section
        id="chapitre-civil"
        className="on-dark scroll-mt-16 relative overflow-hidden bg-maison-nuit py-24 text-blanc md:py-32"
      >
        <GoldDustCanvas className="opacity-45" />
        <div className="shell relative z-10">
          <div className="mb-10 text-center">
            <p className="script text-4xl text-champagne-clair sm:text-5xl">
              Chapitre II
            </p>
            <h2 className="t-1 mt-1 text-blanc">
              Le Mariage <em className="italic text-champagne-clair">Civil</em>
            </h2>
          </div>

          <Carousel360
            photos={civilPhotos}
            onOpenLightbox={(p) => setLightboxPhoto(p)}
          />
        </div>
      </section>

      {/* =====================================================================
          CHAPITRE III — LE MARIAGE RELIGIEUX : ARCHES DE LUMIÈRE
         ===================================================================== */}
      <section
        id="chapitre-eglise"
        className="on-dark scroll-mt-16 relative overflow-hidden bg-maison-bordeaux py-24 text-blanc md:py-32"
      >
        <div className="shell">
          <div className="mb-14 text-center">
            <p className="script text-4xl text-champagne-clair sm:text-5xl">
              Chapitre III
            </p>
            <h2 className="t-1 mt-1 text-blanc">
              Le Mariage{" "}
              <em className="italic text-champagne-clair">Religieux</em>
            </h2>
            <p className="mt-2 text-xs uppercase tracking-[0.26em] text-champagne-clair/85">
              16 Janvier 2027 · Parcelles Assainies, Dakar
            </p>
          </div>

          <CathedralArchesStage
            photos={churchPhotos}
            scriptureReference={
              churchChapter?.scriptureSlot?.reference ??
              "Verset choisi par les mariés"
            }
            onOpenLightbox={(p) => setLightboxPhoto(p)}
          />
        </div>
      </section>

      {/* =====================================================================
          CHAPITRE IV — LA RÉCEPTION : ÉVENTAIL 3D & SALLE DE CINÉMA
         ===================================================================== */}
      <section
        id="chapitre-reception"
        className="on-dark scroll-mt-16 relative overflow-hidden bg-maison-nuit py-24 text-blanc md:py-32"
      >
        <div className="shell">
          <div className="mb-14 text-center">
            <p className="script text-4xl text-champagne-clair sm:text-5xl">
              Chapitre IV
            </p>
            <h2 className="t-1 mt-1 text-blanc">
              La <em className="italic text-champagne-clair">Réception</em>
            </h2>
          </div>

          <ReceptionDeck3D
            photos={receptionPhotos}
            onOpenLightbox={(p) => setLightboxPhoto(p)}
            onOpenCinema={() => setActiveModal("cinema")}
          />
        </div>
      </section>

      {/* =====================================================================
          ACTE FINAL — ENVELOPPE 3D, COMPTE À REBOURS & GESTES DU CŒUR
         ===================================================================== */}
      <section
        id="invitation-3d"
        className="on-dark scroll-mt-16 relative overflow-hidden bg-maison-bordeaux py-24 text-blanc md:py-32"
      >
        <div className="shell">
          <div className="mb-12 text-center">
            <p className="script text-4xl text-champagne-clair sm:text-5xl">
              Votre invitation
            </p>
            <h2 className="t-1 mt-1 text-blanc">
              {settings.weddingDateDisplay}
            </h2>
          </div>

          <InlineEnvelopeAct onOpenRsvp={() => setActiveModal("rsvp")} />

          <div className="mt-16 flex justify-center">
            <CountdownDakar variant="dark" />
          </div>

          {/* Direct Emotional Gestures without Leaving the Page */}
          <div className="mt-12 flex flex-wrap justify-center gap-3.5">
            <button
              type="button"
              onClick={() => setActiveModal("rsvp")}
              className="btn btn-primary"
            >
              <HeartHandshake className="h-4 w-4" />
              <span>Confirmer ma présence</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveModal("guestbook")}
              className="btn btn-ghost"
            >
              <Feather className="h-4 w-4" />
              <span>Livre d&apos;or</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveModal("photos")}
              className="btn btn-ghost"
            >
              <Camera className="h-4 w-4" />
              <span>Vos photos</span>
            </button>
            <Link href="/galeries" className="btn btn-ghost">
              Toutes les galeries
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
