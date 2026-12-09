"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Headphones,
  Info,
  Mic,
  Volume2,
} from "lucide-react";
import { DemoWatermarkTag } from "@/components/shared/DemoWatermarkTag";
import { useWeddingStore } from "@/components/providers/WeddingStoreProvider";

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
  const [activeAudioSlot, setActiveAudioSlot] = useState<string | null>(null);

  const currentQuestion = questions[activeIndex] ?? questions[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? questions.length - 1 : prev - 1));
    setActiveAudioSlot(null);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === questions.length - 1 ? 0 : prev + 1));
    setActiveAudioSlot(null);
  };

  return (
    <div className="bg-paper text-ink">
      {/* ===================================================================
          ACT I — OPENING MONOGRAPH HEADER
         =================================================================== */}
      <section className="relative overflow-hidden border-b border-ink/10 bg-paper-grain pb-20 pt-28 sm:pb-28 sm:pt-36">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.34em] text-brass-deep">
                Le Récit de Daba &amp; Daniel
              </p>
              <h1 className="mt-4 font-display text-5xl font-light leading-[1.03] text-ink sm:text-7xl">
                Comment deux chemins deviennent{" "}
                <span className="italic text-brass-deep">une seule maison.</span>
              </h1>
              <p className="mt-6 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
                Cet espace narratif a été dessiné comme un livre illustré
                évolutif : une chronique de leur rencontre jusqu&apos;à la
                promesse du 16 janvier 2027, suivie de leurs regards croisés sur
                les onze questions qui racontent leur amour à deux voix.
              </p>

              <div className="mt-6 flex items-start gap-3 border border-brass/35 bg-stone/65 p-4 text-xs leading-relaxed text-ink-muted">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-brass-deep" />
                <p>
                  <strong className="font-medium text-ink">
                    Respect de l&apos;authenticité :
                  </strong>{" "}
                  aucune anecdote ni date intermédiaire n&apos;a été inventée.
                  Les blocs ci-dessous constituent la structure prête à recevoir
                  le véritable récit de Daba et Daniel directement depuis{" "}
                  <Link href="/admin" className="underline underline-offset-2">
                    l&apos;atelier d&apos;administration
                  </Link>
                  .
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[16/10] w-full overflow-hidden border border-ink/12 bg-stone">
                <Image
                  src="/images/demo/story-encounter.jpg"
                  alt="Silhouette éditoriale temporaire sur la côte dakaroise au crépuscule"
                  fill
                  priority
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute bottom-3 left-3">
                  <DemoWatermarkTag label="Visuel éditorial temporaire · Modèles fictifs" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          ACT II — CHRONIQUE ILLUSTRÉE (BOOK-MARGIN TIMELINE)
         =================================================================== */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="mb-14 flex flex-col justify-between gap-4 border-b border-ink/12 pb-8 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[10.5px] uppercase tracking-[0.3em] text-brass-deep">
                Chronique narrative
              </p>
              <h2 className="mt-2 font-display text-3xl font-light text-ink sm:text-5xl">
                Les pages de leur histoire
              </h2>
            </div>
            <a
              href="#regards-croises"
              className="border-b border-ink pb-1 font-mono text-[11px] uppercase tracking-[0.22em] text-ink transition hover:border-brass hover:text-brass-deep"
            >
              Aller aux regards croisés ↓
            </a>
          </div>

          <div className="space-y-16 lg:space-y-24">
            {milestones.map((m, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <motion.article
                  key={m.id}
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-14"
                >
                  {/* Number & Narrative */}
                  <div
                    className={`lg:col-span-6 ${reversed ? "lg:order-2" : ""}`}
                  >
                    <div className="flex items-center gap-3 font-mono text-[10.5px] uppercase tracking-[0.28em] text-brass-deep">
                      <span>0{idx + 1}</span>
                      <span className="h-px w-8 bg-brass/50" />
                      <span>{m.chapterCode}</span>
                    </div>

                    <h3 className="mt-4 font-display text-3xl font-light text-ink sm:text-4xl">
                      {m.title}
                    </h3>

                    <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-muted">
                      {m.periodLabel}
                      {m.locationLabel ? ` · ${m.locationLabel}` : ""}
                    </p>

                    <p className="mt-5 text-sm leading-relaxed text-ink-muted sm:text-[15.5px]">
                      {m.narrative}
                    </p>

                    {m.isDemoContent && (
                      <span className="mt-5 inline-block border border-ink/12 bg-stone/60 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                        Emplacement prêt pour le texte authentique
                      </span>
                    )}
                  </div>

                  {/* Image Plate */}
                  <div
                    className={`lg:col-span-6 ${reversed ? "lg:order-1" : ""}`}
                  >
                    {m.imageUrl && (
                      <div className="relative aspect-[4/3] w-full overflow-hidden border border-ink/10 bg-stone">
                        <Image
                          src={m.imageUrl}
                          alt={m.title}
                          fill
                          sizes="(min-width: 1024px) 46vw, 100vw"
                          className="object-cover"
                        />
                        {m.isDemoContent && (
                          <div className="absolute bottom-3 right-3">
                            <DemoWatermarkTag label="Visuel temporaire" />
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===================================================================
          ACT III — DEUX PERSONNES, DEUX REGARDS (ALL 11 QUESTIONS + AUDIO SLOTS)
         =================================================================== */}
      <section
        id="regards-croises"
        className="scroll-mt-24 bg-woven-indigo py-20 text-paper sm:py-28 lg:py-36"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-6 border-b border-paper/15 pb-10 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.34em] text-brass-glow">
                Deux personnes · Deux regards · Une seule histoire
              </p>
              <h2 className="mt-3 font-display text-4xl font-light text-paper sm:text-6xl">
                Daba raconte,{" "}
                <span className="italic text-brass-glow">Daniel répond</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-paper/70">
                Les onze questions essentielles de leur histoire, présentées en
                miroir. Chaque réponse peut associer leurs paroles écrites et
                leurs véritables enregistrements vocaux.
              </p>
            </div>

            {/* View Toggle */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setViewMode("mirror")}
                className={`border px-4 py-2 font-mono text-[10.5px] uppercase tracking-[0.2em] transition ${
                  viewMode === "mirror"
                    ? "border-brass bg-brass text-indigo-night"
                    : "border-paper/20 text-paper/75 hover:border-brass/60"
                }`}
              >
                Vue Miroir
              </button>
              <button
                type="button"
                onClick={() => setViewMode("all")}
                className={`border px-4 py-2 font-mono text-[10.5px] uppercase tracking-[0.2em] transition ${
                  viewMode === "all"
                    ? "border-brass bg-brass text-indigo-night"
                    : "border-paper/20 text-paper/75 hover:border-brass/60"
                }`}
              >
                Les {questions.length} questions
              </button>
            </div>
          </div>

          {viewMode === "mirror" && currentQuestion ? (
            <div className="mt-12">
              {/* Interactive Question Index Pills */}
              <div className="flex flex-wrap items-center justify-center gap-2">
                {questions.map((q, idx) => (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => {
                      setActiveIndex(idx);
                      setActiveAudioSlot(null);
                    }}
                    className={`border px-3 py-1.5 font-mono text-[10.5px] transition ${
                      idx === activeIndex
                        ? "border-brass bg-brass/20 text-brass-glow"
                        : "border-paper/15 text-paper/60 hover:border-paper/35 hover:text-paper"
                    }`}
                  >
                    {String(idx + 1).padStart(2, "0")} · {q.theme}
                  </button>
                ))}
              </div>

              {/* Active Question Banner */}
              <div className="mx-auto mt-10 max-w-3xl text-center">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.3em] text-brass-glow">
                  Question {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(questions.length).padStart(2, "0")} —{" "}
                  {currentQuestion.theme}
                </p>
                <h3 className="mt-3 font-display text-3xl font-light text-paper sm:text-5xl">
                  {currentQuestion.question}
                </h3>
              </div>

              {/* Dual Mirror Cards */}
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
                  const slotKey = `${currentQuestion.id}-${speaker}`;
                  const audioOpen = activeAudioSlot === slotKey;

                  return (
                    <div
                      key={speaker}
                      className="flex flex-col justify-between border border-paper/15 bg-indigo-velvet/75 p-7 sm:p-10"
                    >
                      <div>
                        <div className="flex items-center justify-between border-b border-paper/12 pb-6">
                          <div className="flex items-center gap-4">
                            <div className="relative h-20 w-16 overflow-hidden border border-brass/40">
                              <Image
                                src={portrait}
                                alt={`Portrait éditorial temporaire — ${fullName}`}
                                fill
                                sizes="80px"
                                className="object-cover"
                              />
                            </div>
                            <div>
                              <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-brass-glow">
                                {speaker === "daba"
                                  ? "Voix de la mariée"
                                  : "Voix du marié"}
                              </p>
                              <p className="mt-0.5 font-display text-2xl text-paper">
                                {fullName}
                              </p>
                            </div>
                          </div>
                          <span className="border border-paper/15 px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.18em] text-paper/65">
                            {ans.isDemoPlaceholder ? "À intégrer" : "Authentique"}
                          </span>
                        </div>

                        <p className="mt-7 font-display text-2xl italic leading-relaxed text-paper/92">
                          « {ans.text} »
                        </p>
                      </div>

                      {/* Voice Recording Ready Module */}
                      <div className="mt-8 border-t border-paper/12 pt-5">
                        <button
                          type="button"
                          onClick={() =>
                            setActiveAudioSlot(audioOpen ? null : slotKey)
                          }
                          className="flex w-full items-center justify-between border border-brass/30 bg-indigo-night/60 px-4 py-3 text-left transition hover:border-brass"
                        >
                          <span className="flex items-center gap-3">
                            {audioOpen ? (
                              <Volume2 className="h-4 w-4 text-brass-glow" />
                            ) : (
                              <Headphones className="h-4 w-4 text-brass-glow" />
                            )}
                            <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-paper/85">
                              {ans.audioUrl
                                ? "Écouter la réponse vocale"
                                : "Emplacement audio — Voix réelle prête"}
                            </span>
                          </span>
                          <span className="font-mono text-[10px] text-brass-glow">
                            {ans.audioDurationLabel ?? "Audio prêt"}
                          </span>
                        </button>
                        {audioOpen && (
                          <div className="mt-3 flex items-start gap-2.5 bg-paper/[0.04] p-3.5 text-xs text-paper/70">
                            <Mic className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brass-glow" />
                            <p>
                              Lorsque vous enregistrerez la voix de{" "}
                              {speaker === "daba" ? "Daba" : "Daniel"} (format
                              MP3/M4A), l&apos;audio se lira directement ici
                              pendant la lecture de sa réponse.
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Prev / Next Navigation */}
              <div className="mt-10 flex items-center justify-between border-t border-paper/12 pt-6">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="inline-flex items-center gap-2 border border-paper/20 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-paper/85 transition hover:border-brass hover:text-brass-glow"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>Précédente</span>
                </button>
                <span className="font-mono text-xs text-paper/60">
                  {activeIndex + 1} / {questions.length}
                </span>
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 border border-paper/20 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-paper/85 transition hover:border-brass hover:text-brass-glow"
                >
                  <span>Suivante</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          ) : (
            /* Complete 11-Question Editorial Compendium */
            <div className="mt-12 space-y-6">
              {questions.map((q, idx) => (
                <article
                  key={q.id}
                  className="border border-paper/14 bg-indigo-velvet/60 p-6 sm:p-8"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-paper/12 pb-4">
                    <h3 className="font-display text-2xl font-light text-paper sm:text-3xl">
                      <span className="mr-3 font-mono text-xs text-brass-glow">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      {q.question}
                    </h3>
                    <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-brass-glow/80">
                      {q.theme}
                    </span>
                  </div>
                  <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-brass-glow">
                        Daba
                      </p>
                      <p className="mt-2 font-display text-lg italic leading-relaxed text-paper/85">
                        « {q.dabaAnswer.text} »
                      </p>
                    </div>
                    <div className="md:border-l md:border-paper/12 md:pl-6">
                      <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-brass-glow">
                        Daniel
                      </p>
                      <p className="mt-2 font-display text-lg italic leading-relaxed text-paper/85">
                        « {q.danielAnswer.text} »
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Bridge CTA to Chapters */}
          <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-paper/15 pt-10 sm:flex-row">
            <p className="font-display text-2xl italic text-paper/85">
              Poursuivre le voyage vers les cérémonies du mariage
            </p>
            <Link
              href="/chapitres"
              className="inline-flex items-center gap-3 border border-brass bg-brass px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.22em] text-indigo-night transition hover:bg-brass-glow"
            >
              <span>Découvrir les chapitres</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
