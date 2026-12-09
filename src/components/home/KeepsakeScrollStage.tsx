"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { Monogram, WaxSealEmblem } from "@/components/brand/Monogram";
import { LuxuryRedBackdrop } from "@/components/immersive/LuxuryRedBackdrop";
import { GoldDustCanvas } from "@/components/home/GoldDustCanvas";
import { useWeddingStore } from "@/components/providers/WeddingStoreProvider";

/**
 * ACTE II — L'ÉCRIN QUI S'OUVRE AU DÉFILEMENT
 * Scroll-pinned interactive theatrical sequence inspired by luxury Parisian maison storytelling:
 * As the visitor scrolls, the bordeaux satin ribbon unlaces, a golden halo blooms from the ivory box,
 * and floating wedding chapters + the visitor's personalized calligraphed card rise smoothly into view.
 */
export function KeepsakeScrollStage() {
  const { visitorName } = useWeddingStore();
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // 1. Ribbon & Wax Seal untying (0 -> 0.38)
  const ribbonSpread = useTransform(scrollYProgress, [0.05, 0.36], [0, 140]);
  const ribbonOpacity = useTransform(scrollYProgress, [0.14, 0.4], [1, 0]);
  const sealScale = useTransform(scrollYProgress, [0.04, 0.3], [1, 1.3]);
  const sealOpacity = useTransform(scrollYProgress, [0.1, 0.32], [1, 0]);

  // 2. Box Lid lifting & Golden Inner Light blooming (0.2 -> 0.55)
  const lidY = useTransform(scrollYProgress, [0.18, 0.5], [0, -78]);
  const lidOpacity = useTransform(scrollYProgress, [0.35, 0.56], [1, 0.15]);
  const glowOpacity = useTransform(scrollYProgress, [0.22, 0.52, 0.92], [0, 1, 0.78]);
  const glowScale = useTransform(scrollYProgress, [0.22, 0.6], [0.5, 1.25]);

  // 3. Floating Keepsake Artifacts rising out of the box (0.34 -> 0.85)
  const cardsOpacity = useTransform(scrollYProgress, [0.3, 0.52], [0, 1]);
  const dotY = useTransform(scrollYProgress, [0.32, 0.78], [90, -70]);
  const dotX = useTransform(scrollYProgress, [0.32, 0.78], [0, -24]);

  const civilY = useTransform(scrollYProgress, [0.36, 0.8], [110, -108]);
  const centerY = useTransform(scrollYProgress, [0.34, 0.76], [100, -124]);
  const churchY = useTransform(scrollYProgress, [0.38, 0.82], [110, -104]);

  const personalCardY = useTransform(scrollYProgress, [0.4, 0.84], [100, -68]);
  const personalCardX = useTransform(scrollYProgress, [0.4, 0.84], [0, 24]);

  // Narrative subtitles crossfade
  const phase1Opacity = useTransform(scrollYProgress, [0, 0.24, 0.34], [1, 1, 0]);
  const phase2Opacity = useTransform(scrollYProgress, [0.3, 0.46, 0.66, 0.76], [0, 1, 1, 0]);
  const phase3Opacity = useTransform(scrollYProgress, [0.72, 0.86, 1], [0, 1, 1]);

  const recipientLabel = visitorName.trim()
    ? `Pour ${visitorName.trim()}`
    : "Pour vous";

  return (
    <section
      ref={containerRef}
      aria-label="Ouverture de l'écrin du mariage au défilement"
      className="on-dark relative h-[230svh] bg-maison-nuit text-blanc"
    >
      <div className="sticky top-0 flex h-svh flex-col items-center justify-between overflow-hidden pb-10 pt-24 sm:pb-14">
        <LuxuryRedBackdrop variant="nuit" />
        <GoldDustCanvas className="opacity-55" />
        {/* Top poetic whisper */}
        <div className="shell relative z-30 text-center">
          <p className="text-[11px] uppercase tracking-[0.26em] text-champagne-clair/85">
            L&apos;Écrin de Daba &amp; Daniel
          </p>

          <div className="relative mx-auto mt-2 h-16 max-w-2xl sm:h-20">
            <motion.h2
              style={{ opacity: phase1Opacity }}
              className="t-2 absolute inset-x-0 top-0 text-blanc"
            >
              Un ruban se dénoue,{" "}
              <em className="italic text-champagne-clair">l&apos;émotion commence.</em>
            </motion.h2>
            <motion.h2
              style={{ opacity: phase2Opacity }}
              className="t-2 absolute inset-x-0 top-0 text-blanc"
            >
              Quatre cérémonies,{" "}
              <em className="italic text-champagne-clair">un seul serment.</em>
            </motion.h2>
            <motion.h2
              style={{ opacity: phase3Opacity }}
              className="t-2 absolute inset-x-0 top-0 text-blanc"
            >
              Chaque souvenir garde{" "}
              <em className="italic text-champagne-clair">votre présence.</em>
            </motion.h2>
          </div>
        </div>

        {/* Center Interactive Sculptural Keepsake Stage */}
        <div className="relative flex w-full max-w-[1120px] flex-1 items-center justify-center px-4">
          {/* Radiant Golden Inner Light Bloom */}
          <motion.div
            aria-hidden="true"
            style={{ opacity: glowOpacity, scale: glowScale }}
            className="pointer-events-none absolute h-[340px] w-[340px] rounded-full bg-[radial-gradient(closest-side,rgba(255,244,220,0.88),rgba(243,217,177,0.42)_48%,transparent)] mix-blend-screen blur-2xl sm:h-[460px] sm:w-[460px]"
          />

          {/* Floating Memory Artifacts Rising Out of the Box */}
          <motion.div
            style={{ opacity: cardsOpacity }}
            className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center"
          >
            {/* 1. La Dot (far left) */}
            <motion.div
              style={{ y: dotY, x: dotX }}
              className="pointer-events-auto absolute left-[4%] top-[44%] hidden w-36 -rotate-12 overflow-hidden rounded-xl border border-champagne-clair/35 bg-bordeaux-nuit shadow-[0_20px_50px_rgba(0,0,0,0.45)] sm:block md:left-[7%] md:w-48"
            >
              <Link href="/chapitres/la-dot" className="group block">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src="/media/dote/dote-02.jpg"
                    alt="Chapitre I — La Dot de Daba et Daniel"
                    fill
                    sizes="200px"
                    className="object-cover object-top transition duration-700 group-hover:scale-105"
                  />
                </div>
                <p className="bg-ivoire px-3 py-2 text-center text-[11px] font-medium tracking-[0.06em] text-encre">
                  I · La Dot
                </p>
              </Link>
            </motion.div>

            {/* 2. La Mairie (upper left) */}
            <motion.div
              style={{ y: civilY }}
              className="pointer-events-auto absolute left-[8%] top-[36%] w-32 -rotate-6 overflow-hidden rounded-xl border border-champagne-clair/35 bg-bordeaux-nuit shadow-[0_20px_50px_rgba(0,0,0,0.45)] sm:left-[21%] sm:w-44"
            >
              <Link href="/chapitres/mariage-civil" className="group block">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src="/media/mairie/mairie-55.jpg"
                    alt="Chapitre II — Le Livret de Famille à la Mairie"
                    fill
                    sizes="190px"
                    className="object-cover object-top transition duration-700 group-hover:scale-105"
                  />
                </div>
                <p className="bg-ivoire px-3 py-2 text-center text-[11px] font-medium tracking-[0.06em] text-encre">
                  II · La Mairie
                </p>
              </Link>
            </motion.div>

            {/* 3. Center Couple Medallion */}
            <motion.div
              style={{ y: centerY }}
              className="pointer-events-auto relative z-30 w-44 overflow-hidden rounded-2xl border border-champagne-clair/55 bg-ivoire p-1.5 shadow-[0_28px_70px_rgba(0,0,0,0.55)] sm:w-56"
            >
              <Link href="/histoire" className="group block">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl">
                  <Image
                    src="/media/mairie/mairie-14.jpg"
                    alt="Daba Diarra & Daniel Dione"
                    fill
                    sizes="240px"
                    className="object-cover object-top transition duration-700 group-hover:scale-105"
                  />
                </div>
                <p className="pt-2 text-center font-display text-sm text-encre">
                  Daba &amp; Daniel
                </p>
              </Link>
            </motion.div>

            {/* 4. L'Église (upper right) */}
            <motion.div
              style={{ y: churchY }}
              className="pointer-events-auto absolute right-[8%] top-[36%] w-32 rotate-6 overflow-hidden rounded-xl border border-champagne-clair/35 bg-bordeaux-nuit shadow-[0_20px_50px_rgba(0,0,0,0.45)] sm:right-[21%] sm:w-44"
            >
              <Link href="/chapitres/mariage-religieux" className="group block">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src="/media/affiche-mariage.jpeg"
                    alt="Save the Date — 16 Janvier à l'Église Universelle Parcelles"
                    fill
                    sizes="190px"
                    className="object-cover object-top transition duration-700 group-hover:scale-105"
                  />
                </div>
                <p className="bg-ivoire px-3 py-2 text-center text-[11px] font-medium tracking-[0.06em] text-encre">
                  III · L&apos;Église
                </p>
              </Link>
            </motion.div>

            {/* 5. Personalized Calligraphed Invitation Card (far right) */}
            <motion.div
              style={{ y: personalCardY, x: personalCardX }}
              className="pointer-events-auto absolute right-[4%] top-[44%] hidden w-44 rotate-12 rounded-xl border border-champagne/60 bg-ivoire p-4 text-center text-encre shadow-[0_24px_60px_rgba(0,0,0,0.5)] sm:block md:right-[7%] md:w-52"
            >
              <Link href="/invitation" className="block">
                <div className="flex justify-center">
                  <Monogram tone="bordeaux" size={34} />
                </div>
                <p className="script mt-2 truncate text-3xl leading-tight text-bordeaux">
                  {recipientLabel}
                </p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-taupe">
                  16 Janvier 2027 · Dakar
                </p>
              </Link>
            </motion.div>
          </motion.div>

          {/* The Sculptural Ivory & Bordeaux Keepsake Box */}
          <div className="relative z-10 mt-28 flex flex-col items-center sm:mt-36">
            {/* Lid */}
            <motion.div
              style={{ y: lidY, opacity: lidOpacity }}
              className="relative z-20 h-12 w-72 rounded-t-xl border border-champagne/40 bg-gradient-to-b from-[#fbf7f0] to-[#efe5d5] shadow-[0_14px_30px_rgba(0,0,0,0.4)] sm:h-14 sm:w-96"
            >
              <div className="absolute inset-x-0 bottom-0 h-1 bg-bordeaux/80" />
            </motion.div>

            {/* Box Base */}
            <div className="relative flex h-36 w-68 flex-col items-center justify-center overflow-hidden rounded-b-2xl border border-champagne/30 bg-gradient-to-b from-[#f6efe3] to-[#e9dcc9] px-6 text-center shadow-[0_32px_90px_rgba(0,0,0,0.6)] sm:h-44 sm:w-[22.5rem]">
              <Monogram tone="bordeaux" size={50} className="opacity-85" />
              <p className="script mt-1 text-2xl text-bordeaux sm:text-3xl">
                {recipientLabel}
              </p>

              {/* Left & Right Satin Bordeaux Ribbons that unlace on scroll */}
              <motion.div
                style={{ x: useTransform(ribbonSpread, (v) => -v), opacity: ribbonOpacity }}
                className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-[#68101c] via-[#801624] to-[#981f30] shadow-inner"
              />
              <motion.div
                style={{ x: ribbonSpread, opacity: ribbonOpacity }}
                className="pointer-events-none absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-[#68101c] via-[#801624] to-[#981f30] shadow-inner"
              />
              {/* Horizontal Gold Satin Trim */}
              <motion.div
                style={{ opacity: ribbonOpacity }}
                className="pointer-events-none absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-champagne-clair/70"
              />

              {/* Central Wax Seal */}
              <motion.div
                style={{ scale: sealScale, opacity: sealOpacity }}
                className="pointer-events-none absolute z-30"
              >
                <WaxSealEmblem
                  size={80}
                  className="drop-shadow-[0_12px_20px_rgba(30,5,10,0.55)]"
                />
              </motion.div>
            </div>
          </div>
        </div>

        {/* Bottom Gentle Action */}
        <div className="relative z-30 flex flex-wrap items-center justify-center gap-3 px-4">
          <a href="#histoire" className="btn btn-primary text-sm">
            Lire leur histoire
          </a>
          <a href="#chapitre-dot" className="btn btn-ghost text-sm">
            Ouvrir les chapitres
          </a>
        </div>
      </div>
    </section>
  );
}
