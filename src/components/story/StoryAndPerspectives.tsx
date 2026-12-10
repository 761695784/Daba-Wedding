"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowDown,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Heart,
  Sparkles,
} from "lucide-react";
import { Monogram } from "@/components/brand/Monogram";
import { LuxuryRedBackdrop } from "@/components/immersive/LuxuryRedBackdrop";
import { GoldDustCanvas } from "@/components/home/GoldDustCanvas";
import { useWeddingStore } from "@/components/providers/WeddingStoreProvider";

const EASE_EXPO = [0.16, 1, 0.3, 1] as const;

export function StoryAndPerspectives() {
  const { data } = useWeddingStore();
  const milestones = data.storyMilestones
    .filter((m) => m.isPublished)
    .sort((a, b) => a.order - b.order);

  const questions = data.coupleQuestions
    .filter((q) => q.isPublished)
    .sort((a, b) => a.order - b.order);

  const [activeIndex, setActiveIndex] = useState(0);
  const [viewMode, setViewMode] = useState<"mirror" | "all">("mirror");

  const currentQuestion = questions[activeIndex] ?? questions[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? questions.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === questions.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="bg-blanc text-encre">
      {/* ===================================================================
          ACTE I — OUVERTURE COUTURE VELOURS BORDEAUX & PORTRAIT DU COUPLE
         =================================================================== */}
      <section className="on-dark relative flex min-h-[92svh] items-center overflow-hidden bg-maison-nuit pb-20 pt-28 text-blanc sm:pb-28 sm:pt-36">
        <LuxuryRedBackdrop variant="nuit" />
        <GoldDustCanvas className="opacity-45" />

        <div className="shell relative z-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Editorial Narrative Opening */}
            <div className="lg:col-span-6">
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: EASE_EXPO }}
                className="script text-4xl text-champagne-clair sm:text-5xl"
              >
                Il y a deux ans…
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08, duration: 0.85, ease: EASE_EXPO }}
                className="t-hero mt-2 font-normal text-blanc"
              >
                Une histoire de{" "}
                <em className="italic text-champagne-clair">foi,</em> de vérité
                et de fidélité.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.16, duration: 0.85, ease: EASE_EXPO }}
                className="mt-6 max-w-xl text-base leading-relaxed text-blanc/80 sm:text-lg"
              >
                Pas un simple coup de foudre, mais la rencontre profonde de deux
                caractères qui se reconnaissent, des fous rires aux épreuves
                surmontées main dans la main, jusqu&apos;aux liens sacrés du
                mariage.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.26, duration: 0.8, ease: EASE_EXPO }}
                className="mt-9 flex flex-wrap items-center gap-3.5"
              >
                <a href="#chronique" className="btn btn-primary text-sm">
                  <span>Lire leur chronique</span>
                  <ArrowDown className="h-4 w-4" />
                </a>
                <a href="#regards-croises" className="btn btn-ghost text-sm">
                  <span>Les deux regards</span>
                </a>
              </motion.div>
            </div>

            {/* Layered Couture Arch Portraits */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 0.14, duration: 0.95, ease: EASE_EXPO }}
              className="relative mx-auto w-full max-w-[490px] lg:col-span-6 lg:justify-self-end"
            >
              {/* Main Arched Portrait */}
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-[16rem] rounded-b-[2.5rem] border border-champagne-clair/45 bg-bordeaux-nuit shadow-[0_36px_100px_rgba(12,2,5,0.65)]">
                <Image
                  src="/media/mairie/mairie-12.jpg"
                  alt="Daba Diarra et Daniel Dione marchant main dans la main"
                  fill
                  priority
                  sizes="(min-width: 1024px) 490px, 92vw"
                  className="object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bordeaux-nuit/75 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-6 text-center">
                  <p className="script text-3xl text-champagne-clair">
                    Daba &amp; Daniel
                  </p>
                  <p className="mt-0.5 text-[10.5px] uppercase tracking-[0.26em] text-blanc/80">
                    Deux ans de chemin · Dakar
                  </p>
                </div>
              </div>

              {/* Floating Secondary Complicity Medallion */}
              <div className="absolute -bottom-5 -left-4 hidden h-32 w-32 overflow-hidden rounded-full border-2 border-champagne-clair/75 bg-bordeaux-nuit shadow-[0_20px_50px_rgba(0,0,0,0.55)] sm:block md:-left-8 md:h-36 md:w-36">
                <Image
                  src="/media/dote/dote-02.jpg"
                  alt="Complicité de Daba et Daniel"
                  fill
                  sizes="150px"
                  className="object-cover object-top"
                />
              </div>

              {/* Floating Monogram Crest */}
              <div className="absolute -right-3 top-10 hidden h-20 w-20 items-center justify-center rounded-full border border-champagne-clair/45 bg-bordeaux-nuit/85 shadow-xl backdrop-blur-md sm:flex">
                <Monogram tone="brass" size={44} />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          ACTE II — LA CHRONIQUE VIVANTE (BLANC PUR & IVOIRE COUTURE)
         =================================================================== */}
      <section
        id="chronique"
        className="scroll-mt-20 relative bg-blanc py-24 sm:py-32"
      >
        <div className="shell">
          <div className="mx-auto max-w-2xl text-center">
            <p className="script text-4xl text-bordeaux sm:text-5xl">
              Les pages de leur vie
            </p>
            <h2 className="t-1 mt-1 text-encre">
              De la rencontre{" "}
              <em className="italic text-bordeaux">aux liens sacrés</em>
            </h2>
            <div className="weft-rule mx-auto mt-6 w-36" />
          </div>

          <div className="relative mt-20 space-y-20 lg:space-y-28">
            {/* Subtle vertical champagne thread on desktop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-10 left-1/2 top-10 hidden w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-champagne/55 to-transparent lg:block"
            />

            {milestones.map((m, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <motion.article
                  key={m.id}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.22 }}
                  transition={{ duration: 0.85, ease: EASE_EXPO }}
                  className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16"
                >
                  {/* Center Golden Node on Desktop */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute left-1/2 top-1/2 z-10 hidden h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-champagne bg-blanc text-bordeaux shadow-md lg:flex"
                  >
                    <Heart className="h-4 w-4 fill-bordeaux/15" />
                  </div>

                  {/* Photo Frame */}
                  <div
                    className={`lg:col-span-6 ${
                      reversed ? "lg:order-2 lg:pl-8" : "lg:pr-8"
                    }`}
                  >
                    {m.imageUrl && (
                      <div className="group relative aspect-[4/4.2] w-full overflow-hidden rounded-[2.2rem] bg-ivoire p-2.5 shadow-[0_24px_70px_rgba(80,34,18,0.12)] sm:aspect-[4/3.6]">
                        <div className="relative h-full w-full overflow-hidden rounded-[1.7rem]">
                          <Image
                            src={m.imageUrl}
                            alt={m.title}
                            fill
                            sizes="(min-width: 1024px) 44vw, 96vw"
                            className="object-cover object-top transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Narrative Column */}
                  <div
                    className={`lg:col-span-6 ${
                      reversed ? "lg:order-1 lg:pr-10 lg:text-right" : "lg:pl-10"
                    }`}
                  >
                    <div
                      className={`flex items-center gap-3 text-xs uppercase tracking-[0.26em] text-bordeaux ${
                        reversed ? "lg:justify-end" : ""
                      }`}
                    >
                      <span className="font-display text-2xl font-normal italic text-champagne">
                        0{idx + 1}
                      </span>
                      <span className="h-px w-8 bg-champagne/60" />
                      <span>{m.chapterCode}</span>
                    </div>

                    <h3 className="t-2 mt-4 text-encre">{m.title}</h3>

                    <p className="mt-2 text-xs uppercase tracking-[0.2em] text-taupe">
                      {m.periodLabel}
                      {m.locationLabel ? ` · ${m.locationLabel}` : ""}
                    </p>

                    <p
                      className={`mt-6 font-display text-xl italic leading-relaxed text-brun sm:text-2xl ${
                        reversed ? "lg:ml-auto lg:max-w-xl" : "max-w-xl"
                      }`}
                    >
                      « {m.narrative} »
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===================================================================
          INTERLUDE CITATION — LA FORCE D'UN AMOUR VÉRITABLE
         =================================================================== */}
      <section className="bg-ivoire py-20 sm:py-24">
        <div className="shell">
          <div className="mx-auto max-w-3xl text-center">
            <Sparkles className="mx-auto h-5 w-5 text-bordeaux" strokeWidth={1.4} />
            <p className="mt-5 font-display text-3xl italic leading-snug text-encre sm:text-4xl">
              « Lorsqu&apos;on s&apos;accroche à sa foi et à un amour véritable,
              on surmonte tout et on va jusqu&apos;au bout. »
            </p>
            <p className="script mt-5 text-3xl text-bordeaux">
              Daba &amp; Daniel
            </p>
          </div>
        </div>
      </section>

      {/* ===================================================================
          ACTE III — DEUX PERSONNES, DEUX REGARDS (FOND BORDEAUX FILIGRANÉ)
         =================================================================== */}
      <section
        id="regards-croises"
        className="on-dark scroll-mt-20 relative overflow-hidden bg-maison-bordeaux py-24 text-blanc sm:py-32"
      >
        <LuxuryRedBackdrop variant="bordeaux" />

        <div className="shell relative z-10">
          {/* Header + View Mode Switcher */}
          <div className="flex flex-col items-center justify-between gap-6 text-center lg:flex-row lg:items-end lg:text-left">
            <div className="max-w-2xl">
              <p className="script text-4xl text-champagne-clair sm:text-5xl">
                Deux regards, une histoire
              </p>
              <h2 className="t-1 mt-1 text-blanc">
                Daba raconte,{" "}
                <em className="italic text-champagne-clair">Daniel répond</em>
              </h2>
            </div>

            <div className="inline-flex rounded-full border border-champagne-clair/35 bg-bordeaux-nuit/50 p-1 backdrop-blur-sm">
              <button
                type="button"
                onClick={() => setViewMode("mirror")}
                className={`rounded-full px-5 py-2 text-xs font-medium tracking-[0.12em] uppercase transition ${
                  viewMode === "mirror"
                    ? "bg-blanc text-bordeaux shadow-sm"
                    : "text-blanc/80 hover:text-champagne-clair"
                }`}
              >
                Vue Miroir
              </button>
              <button
                type="button"
                onClick={() => setViewMode("all")}
                className={`rounded-full px-5 py-2 text-xs font-medium tracking-[0.12em] uppercase transition ${
                  viewMode === "all"
                    ? "bg-blanc text-bordeaux shadow-sm"
                    : "text-blanc/80 hover:text-champagne-clair"
                }`}
              >
                Tout lire
              </button>
            </div>
          </div>

          {viewMode === "mirror" && currentQuestion ? (
            <div className="mt-12">
              {/* Theme Pills */}
              <div className="flex flex-wrap items-center justify-center gap-2">
                {questions.map((q, idx) => (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`rounded-full px-4 py-1.5 text-xs transition ${
                      idx === activeIndex
                        ? "bg-champagne-clair font-medium text-bordeaux-nuit shadow-sm"
                        : "border border-blanc/20 bg-bordeaux-nuit/35 text-blanc/75 hover:border-champagne-clair/60 hover:text-blanc"
                    }`}
                  >
                    {String(idx + 1).padStart(2, "0")} · {q.theme}
                  </button>
                ))}
              </div>

              {/* Animated Mirror Stage */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentQuestion.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.45, ease: EASE_EXPO }}
                  className="mt-10"
                >
                  <div className="mx-auto max-w-3xl text-center">
                    <p className="text-xs uppercase tracking-[0.28em] text-champagne-clair">
                      Question {String(activeIndex + 1).padStart(2, "0")} /{" "}
                      {String(questions.length).padStart(2, "0")} ·{" "}
                      {currentQuestion.theme}
                    </p>
                    <h3 className="t-2 mt-3 text-blanc">
                      {currentQuestion.question}
                    </h3>
                  </div>

                  {/* Mirrored Luxury Cards */}
                  <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
                    {(["daba", "daniel"] as const).map((speaker) => {
                      const ans =
                        speaker === "daba"
                          ? currentQuestion.dabaAnswer
                          : currentQuestion.danielAnswer;
                      const portrait =
                        speaker === "daba"
                          ? data.couple.bridePortrait
                          : data.couple.groomPortrait;
                      const fullName =
                        speaker === "daba"
                          ? data.couple.brideFullName
                          : data.couple.groomFullName;

                      return (
                        <article
                          key={speaker}
                          className="relative overflow-hidden rounded-[2rem] border border-champagne-clair/30 bg-bordeaux-nuit/65 p-8 shadow-[0_24px_65px_rgba(20,3,7,0.45)] backdrop-blur-md sm:p-11"
                        >
                          <div className="pointer-events-none absolute inset-3 rounded-[1.5rem] border border-champagne-clair/12" />

                          <div className="relative z-10 flex items-center gap-4 border-b border-blanc/12 pb-6">
                            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border-2 border-champagne-clair/80 shadow-md">
                              <Image
                                src={portrait}
                                alt={fullName}
                                fill
                                sizes="64px"
                                className={
                                  speaker === "daba"
                                    ? "object-cover object-top"
                                    : "object-cover object-[22%_14%] scale-125"
                                }
                              />
                            </div>
                            <div>
                              <p className="text-[10.5px] uppercase tracking-[0.26em] text-champagne-clair/85">
                                {speaker === "daba"
                                  ? "Le regard de la mariée"
                                  : "Le regard du marié"}
                              </p>
                              <p className="font-display text-2xl text-blanc">
                                {fullName}
                              </p>
                            </div>
                          </div>

                          <p className="relative z-10 mt-7 font-display text-2xl italic leading-relaxed text-blanc/95 sm:text-[1.7rem]">
                            « {ans.text} »
                          </p>
                        </article>
                      );
                    })}
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Couture Prev / Next Controls */}
              <div className="mt-10 flex items-center justify-between gap-4 border-t border-blanc/15 pt-7">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="btn btn-ghost text-xs sm:text-sm"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>Précédente</span>
                </button>
                <span className="text-xs tracking-[0.22em] text-champagne-clair">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(questions.length).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  onClick={handleNext}
                  className="btn btn-ghost text-xs sm:text-sm"
                >
                  <span>Suivante</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          ) : (
            /* Complete Editorial Compendium */
            <div className="mt-12 space-y-6">
              {questions.map((q, idx) => (
                <article
                  key={q.id}
                  className="rounded-[2rem] border border-champagne-clair/25 bg-bordeaux-nuit/60 p-7 backdrop-blur-md sm:p-9"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-blanc/12 pb-4">
                    <h3 className="font-display text-2xl font-normal text-blanc sm:text-3xl">
                      <span className="mr-3 text-sm text-champagne-clair">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      {q.question}
                    </h3>
                    <span className="text-[10.5px] uppercase tracking-[0.24em] text-champagne-clair/80">
                      {q.theme}
                    </span>
                  </div>
                  <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                    <div>
                      <p className="script text-3xl text-champagne-clair">
                        Daba
                      </p>
                      <p className="mt-1 font-display text-lg italic leading-relaxed text-blanc/90">
                        « {q.dabaAnswer.text} »
                      </p>
                    </div>
                    <div className="md:border-l md:border-blanc/12 md:pl-7">
                      <p className="script text-3xl text-champagne-clair">
                        Daniel
                      </p>
                      <p className="mt-1 font-display text-lg italic leading-relaxed text-blanc/90">
                        « {q.danielAnswer.text} »
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Bridge CTA */}
          <div className="mt-16 flex flex-col items-center justify-between gap-5 border-t border-blanc/15 pt-10 text-center sm:flex-row sm:text-left">
            <div>
              <p className="script text-3xl text-champagne-clair">
                La suite du voyage
              </p>
              <p className="font-display text-2xl text-blanc">
                Découvrez les chapitres &amp; la galerie du mariage
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              <Link href="/chapitres" className="btn btn-primary text-sm">
                <span>Voir les chapitres</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/galeries" className="btn btn-ghost text-sm">
                <span>Ouvrir la galerie</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
