"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  ExternalLink,
  Images,
  MapPin,
  RotateCcw,
} from "lucide-react";
import { Monogram, WaxSealEmblem } from "@/components/brand/Monogram";
import { useWeddingStore } from "@/components/providers/WeddingStoreProvider";
import { WEDDING_VENUE_MAPS } from "@/lib/data/demo-data";

export function InlineEnvelopeAct() {
  const { visitorName, playSealChimeIfAllowed } = useWeddingStore();
  const [stage, setStage] = useState<"sealed" | "opening" | "open">("sealed");

  const recipient = visitorName.trim() || "Nos chers invités";

  const openSeal = () => {
    if (stage !== "sealed") return;
    playSealChimeIfAllowed();
    setStage("opening");
    window.setTimeout(() => setStage("open"), 780);
  };

  return (
    <div className="mx-auto max-w-2xl">
      <AnimatePresence mode="wait">
        {stage !== "open" ? (
          <motion.div
            key="inline-sealed"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            exit={{ opacity: 0, scale: 0.96 }}
            className="mx-auto flex max-w-[500px] flex-col items-center"
          >
            <div className="envelope-scene w-full">
              <div
                role="button"
                tabIndex={0}
                onClick={openSeal}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openSeal();
                  }
                }}
                aria-label="Briser le sceau de cire"
                className="group relative aspect-[1.48/1] w-full cursor-pointer select-none overflow-visible rounded-2xl border border-champagne-clair/35 bg-[#520F1C] shadow-[0_32px_90px_rgba(0,0,0,0.55)] transition duration-500 hover:-translate-y-1"
              >
                <motion.div
                  initial={{ y: 0 }}
                  animate={stage === "opening" ? { y: -70 } : { y: 0 }}
                  transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-x-4 bottom-3 top-4 z-10 flex flex-col items-center justify-center rounded-xl bg-ivoire text-encre"
                >
                  <Monogram tone="bordeaux" size={42} />
                  <p className="mt-1 font-display text-lg">Daba &amp; Daniel</p>
                </motion.div>

                <div
                  className="pointer-events-none absolute inset-0 z-20 rounded-2xl"
                  style={{
                    background:
                      "linear-gradient(148deg, #641422 0%, #4A0D18 49.5%, transparent 50%), linear-gradient(212deg, #641422 0%, #440B15 49.5%, transparent 50%)",
                  }}
                />
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[62%] rounded-b-2xl border-t border-champagne-clair/25"
                  style={{
                    clipPath: "polygon(0 100%, 50% 12%, 100% 100%)",
                    background:
                      "linear-gradient(180deg, #6B1524 0%, #420A13 100%)",
                  }}
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-5 z-30 px-6 text-center">
                  <p className="script truncate text-3xl text-blanc sm:text-4xl">
                    {recipient}
                  </p>
                </div>

                <motion.div
                  animate={stage === "opening" ? { rotateX: -175 } : { rotateX: 0 }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  className="envelope-flap pointer-events-none absolute inset-x-0 top-0 z-30 h-[58%]"
                >
                  <div
                    className="h-full w-full border-b border-champagne-clair/35"
                    style={{
                      clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                      background:
                        "linear-gradient(180deg, #751828 0%, #4E0E1A 100%)",
                    }}
                  />
                </motion.div>

                <motion.div
                  animate={
                    stage === "opening"
                      ? { scale: 1.25, opacity: 0 }
                      : { scale: 1, opacity: 1 }
                  }
                  transition={{ duration: 0.38 }}
                  className="absolute left-1/2 top-[52%] z-40 -translate-x-1/2 -translate-y-1/2"
                >
                  <WaxSealEmblem
                    size={88}
                    className="drop-shadow-[0_14px_24px_rgba(0,0,0,0.55)] transition duration-500 group-hover:scale-108"
                  />
                </motion.div>
              </div>
            </div>

            <button
              type="button"
              onClick={openSeal}
              className="btn btn-primary mt-8 text-sm"
            >
              Briser le sceau
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="inline-open"
            initial={{ opacity: 0, y: 26, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="on-light relative overflow-hidden rounded-[2rem] border border-champagne/55 bg-ivoire px-7 py-10 text-center text-encre shadow-[0_32px_90px_rgba(0,0,0,0.5)] sm:px-12 sm:py-14"
          >
            <div className="pointer-events-none absolute inset-4 rounded-[1.5rem] border border-champagne/40" />
            <div className="relative z-10 flex flex-col items-center">
              <Monogram tone="bordeaux" size={72} />
              <p className="script mt-4 text-4xl text-bordeaux">
                {visitorName.trim()
                  ? `Cher(e) ${visitorName.trim()},`
                  : "Vous êtes invités"}
              </p>
              <h3 className="t-2 mt-3 text-encre">
                Daba Diarra <em className="italic text-bordeaux">&amp;</em>{" "}
                Daniel Dione
              </h3>
              <div className="weft-rule my-5 w-32" />
              <p className="font-display text-2xl text-encre">
                Samedi 16 janvier 2027 · 16h00
              </p>

              <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs uppercase tracking-[0.15em]">
                <a
                  href={WEDDING_VENUE_MAPS.eglise}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-bordeaux underline decoration-bordeaux/35 underline-offset-4 hover:text-encre"
                >
                  <MapPin className="h-3.5 w-3.5" />
                  <span>Église Universelle Parcelles</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
                <span aria-hidden="true" className="text-taupe">
                  ·
                </span>
                <a
                  href={WEDDING_VENUE_MAPS.reception}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-bordeaux underline decoration-bordeaux/35 underline-offset-4 hover:text-encre"
                >
                  <MapPin className="h-3.5 w-3.5" />
                  <span>Salle Notre Dame du Liban</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>

              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Link href="/galeries" className="btn btn-primary text-sm">
                  <Images className="h-4 w-4" />
                  <span>Découvrir la galerie</span>
                </Link>
                <Link href="/invitation" className="btn btn-ghost text-sm">
                  <span>Carte complète</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <button
                type="button"
                onClick={() => setStage("sealed")}
                className="mt-6 inline-flex items-center gap-1.5 text-xs text-taupe hover:text-bordeaux"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Refermer</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
