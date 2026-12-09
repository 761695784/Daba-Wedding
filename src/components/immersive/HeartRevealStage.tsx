"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { Heart, Maximize2 } from "lucide-react";
import type { MediaItem } from "@/types/wedding";

interface HeartRevealStageProps {
  photo: MediaItem;
  onOpenLightbox: (photo: MediaItem) => void;
}

/**
 * SECTION 2 — LE CŒUR ROUGE QUI S'OUVRE SUR FOND BLANC PUR
 * Fond entièrement blanc (#FFFFFF). Seul un grand cœur rouge velours sculpté
 * s'ouvre en deux moitiés au défilement (ou au clic) pour dévoiler la photo
 * historique de complicité de Daba & Daniel.
 */
export function HeartRevealStage({
  photo,
  onOpenLightbox,
}: HeartRevealStageProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [clickedOpen, setClickedOpen] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // Two halves of the sculpted red heart part smoothly outward as user scrolls
  const leftHalfX = useTransform(scrollYProgress, [0.08, 0.62], ["0%", "-108%"]);
  const rightHalfX = useTransform(scrollYProgress, [0.08, 0.62], ["0%", "108%"]);
  const leftRotate = useTransform(scrollYProgress, [0.08, 0.62], [0, -14]);
  const rightRotate = useTransform(scrollYProgress, [0.08, 0.62], [0, 14]);
  const halvesOpacity = useTransform(scrollYProgress, [0.46, 0.78], [1, 0.14]);

  // Inner complicity photo blooms smoothly forward
  const photoScale = useTransform(scrollYProgress, [0.1, 0.68], [0.84, 1.03]);
  const photoOpacity = useTransform(scrollYProgress, [0.12, 0.42], [0.15, 1]);
  const captionOpacity = useTransform(scrollYProgress, [0.45, 0.75], [0, 1]);

  return (
    <section
      id="coeur-complice"
      ref={sectionRef}
      aria-label="Le cœur qui s'ouvre sur la complicité de Daba et Daniel"
      className="relative h-[185svh] bg-blanc text-encre"
    >
      <div className="sticky top-0 flex h-svh flex-col items-center justify-center overflow-hidden bg-blanc px-5 py-16">
        {/* Whisper top title — pure minimal emotion on pure white */}
        <div className="mb-6 text-center sm:mb-8">
          <p className="script text-4xl text-bordeaux sm:text-5xl">
            Un seul battement
          </p>
          <p className="mt-1 text-[11px] uppercase tracking-[0.26em] text-taupe">
            Défilez ou touchez le cœur
          </p>
        </div>

        {/* Center Red Heart Portal */}
        <div className="relative flex aspect-square w-full max-w-[340px] items-center justify-center sm:max-w-[460px] md:max-w-[510px]">
          {/* Underlying Historic Complicity Photo revealed inside the Heart Silhouette */}
          <motion.button
            type="button"
            onClick={() => onOpenLightbox(photo)}
            style={
              clickedOpen
                ? { scale: 1.02, opacity: 1 }
                : { scale: photoScale, opacity: photoOpacity }
            }
            aria-label="Ouvrir la photo de complicité de Daba et Daniel en plein écran"
            className="group relative size-full cursor-pointer focus-visible:outline-bordeaux"
          >
            {/* Heart-clipped image frame via SVG clipPath */}
            <svg viewBox="0 0 200 185" className="size-full drop-shadow-[0_26px_55px_rgba(128,22,36,0.22)]">
              <defs>
                <clipPath id="historic-heart-clip" clipPathUnits="objectBoundingBox">
                  <path d="M0.5,0.95 C0.47,0.92 0.04,0.63 0.04,0.34 C0.04,0.16 0.18,0.04 0.34,0.04 C0.43,0.04 0.48,0.1 0.5,0.15 C0.52,0.1 0.57,0.04 0.66,0.04 C0.82,0.04 0.96,0.16 0.96,0.34 C0.96,0.63 0.53,0.92 0.5,0.95 Z" />
                </clipPath>
              </defs>
              {/* Soft Crimson Heart Outline Border */}
              <path
                d="M100 176 C94 170 8 117 8 63 C8 30 36 8 68 8 C86 8 96 19 100 28 C104 19 114 8 132 8 C164 8 192 30 192 63 C192 117 106 170 100 176 Z"
                fill="#FFFFFF"
                stroke="#A01428"
                strokeWidth="2.4"
              />
            </svg>

            <div
              className="absolute inset-[2.5%] overflow-hidden"
              style={{ clipPath: "url(#historic-heart-clip)" }}
            >
              <Image
                src={photo.src}
                alt={photo.title}
                fill
                sizes="(min-width: 768px) 500px, 90vw"
                className="object-cover object-[50%_14%] transition-transform duration-1000 group-hover:scale-105"
              />
              <span className="absolute bottom-7 left-1/2 flex h-9 w-9 -translate-x-1/2 items-center justify-center rounded-full bg-bordeaux/80 text-blanc opacity-0 backdrop-blur-sm transition group-hover:opacity-100">
                <Maximize2 className="h-4 w-4" />
              </span>
            </div>
          </motion.button>

          {/* ===============================================================
              TWO PARTING RED HEART HALVES (ONLY ELEMENT IN RED ON WHITE!)
             =============================================================== */}
          <div
            role="button"
            tabIndex={0}
            onClick={() => setClickedOpen((o) => !o)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setClickedOpen((o) => !o);
              }
            }}
            aria-label="Ouvrir le cœur rouge"
            className="pointer-events-auto absolute inset-0 z-20 cursor-pointer"
          >
            {/* LEFT RED HEART HALF */}
            <motion.div
              style={
                clickedOpen
                  ? { x: "-108%", rotate: -14, opacity: 0.08 }
                  : { x: leftHalfX, rotate: leftRotate, opacity: halvesOpacity }
              }
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 will-change-transform"
            >
              <svg
                viewBox="0 0 200 185"
                className="size-full drop-shadow-[0_20px_38px_rgba(128,22,36,0.34)]"
                style={{ clipPath: "inset(0 50% 0 0)" }}
              >
                <defs>
                  <linearGradient id="redHeartLeft" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#C11A33" />
                    <stop offset="52%" stopColor="#921024" />
                    <stop offset="100%" stopColor="#650918" />
                  </linearGradient>
                </defs>
                <path
                  d="M100 176 C94 170 8 117 8 63 C8 30 36 8 68 8 C86 8 96 19 100 28 C104 19 114 8 132 8 C164 8 192 30 192 63 C192 117 106 170 100 176 Z"
                  fill="url(#redHeartLeft)"
                />
                {/* Embossed champagne inner filigree line */}
                <path
                  d="M100 165 C94 159 18 111 18 64 C18 37 42 18 68 18 C83 18 93 27 100 37"
                  fill="none"
                  stroke="rgba(243,217,177,0.45)"
                  strokeWidth="1.2"
                />
                <text
                  x="76"
                  y="98"
                  textAnchor="middle"
                  fill="#F3D9B1"
                  fontFamily="Georgia, serif"
                  fontSize="24"
                  opacity="0.92"
                >
                  D
                </text>
              </svg>
            </motion.div>

            {/* RIGHT RED HEART HALF */}
            <motion.div
              style={
                clickedOpen
                  ? { x: "108%", rotate: 14, opacity: 0.08 }
                  : { x: rightHalfX, rotate: rightRotate, opacity: halvesOpacity }
              }
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 will-change-transform"
            >
              <svg
                viewBox="0 0 200 185"
                className="size-full drop-shadow-[0_20px_38px_rgba(128,22,36,0.34)]"
                style={{ clipPath: "inset(0 0 0 50%)" }}
              >
                <defs>
                  <linearGradient id="redHeartRight" x1="100%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#B81830" />
                    <stop offset="52%" stopColor="#880E20" />
                    <stop offset="100%" stopColor="#5C0815" />
                  </linearGradient>
                </defs>
                <path
                  d="M100 176 C94 170 8 117 8 63 C8 30 36 8 68 8 C86 8 96 19 100 28 C104 19 114 8 132 8 C164 8 192 30 192 63 C192 117 106 170 100 176 Z"
                  fill="url(#redHeartRight)"
                />
                <path
                  d="M100 37 C107 27 117 18 132 18 C158 18 182 37 182 64 C182 111 106 159 100 165"
                  fill="none"
                  stroke="rgba(243,217,177,0.45)"
                  strokeWidth="1.2"
                />
                <text
                  x="124"
                  y="98"
                  textAnchor="middle"
                  fill="#F3D9B1"
                  fontFamily="Georgia, serif"
                  fontSize="24"
                  opacity="0.92"
                >
                  D
                </text>
              </svg>
            </motion.div>
          </div>
        </div>

        {/* Poetic Reveal Caption */}
        <motion.div
          style={clickedOpen ? { opacity: 1 } : { opacity: captionOpacity }}
          className="mt-6 flex flex-col items-center text-center"
        >
          <p className="font-display text-2xl italic text-encre sm:text-3xl">
            Daba &amp; Daniel — Complicité éternelle
          </p>
          <button
            type="button"
            onClick={() => onOpenLightbox(photo)}
            className="mt-3 inline-flex items-center gap-2 rounded-full border border-bordeaux/25 px-5 py-2 text-xs font-medium text-bordeaux transition hover:bg-bordeaux hover:text-blanc"
          >
            <Heart className="h-3.5 w-3.5 fill-current" />
            <span>Voir en grand</span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
