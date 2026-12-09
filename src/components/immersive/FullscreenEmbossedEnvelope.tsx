"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

interface FullscreenEmbossedEnvelopeProps {
  visible: boolean;
  recipientLabel?: string;
  onSealTap?: () => void;
  onOpened: () => void;
  onSkip?: () => void;
}

/**
 * OUVERTURE SIGNATURE PLEIN ÉCRAN — ENVELOPPE BORDEAUX GAUFRÉE 3D & SCEAU DE CIRE
 * Inspirée de la vidéo de référence :
 * 1. L'enveloppe bordeaux gaufrée de motifs floraux couvre 100% de l'écran (4 rabats en X).
 * 2. Au centre repose un sceau de cire rouge-bordeaux brillant frappé du monogramme D·D en or.
 * 3. Au clic/tap sur le sceau, le sceau s'illumine et se brise, puis les 4 rabats gaufrés
 *    s'ouvrent simultanément vers le haut, le bas, la gauche et la droite pour révéler le site !
 */
export function FullscreenEmbossedEnvelope({
  visible,
  recipientLabel,
  onSealTap,
  onOpened,
  onSkip,
}: FullscreenEmbossedEnvelopeProps) {
  const [phase, setPhase] = useState<"sealed" | "breaking" | "parting">("sealed");

  // Reset phase whenever visibility turns back on (e.g. replay)
  useEffect(() => {
    if (!visible) return;
    const raf = window.requestAnimationFrame(() => setPhase("sealed"));
    return () => window.cancelAnimationFrame(raf);
  }, [visible]);

  // Lock page scroll while the fullscreen sealed envelope is closed
  useEffect(() => {
    if (!visible) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [visible]);

  const handleBreakSeal = () => {
    if (phase !== "sealed") return;
    onSealTap?.();
    setPhase("breaking");
    window.setTimeout(() => {
      setPhase("parting");
    }, 260);
    window.setTimeout(() => {
      onOpened();
    }, 1220);
  };

  // Rich embossed botanical damask SVG tile rendered inline for instant 0ms load & retina sharpness
  const embossedPatternSvg = (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 size-full opacity-95"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        {/* Tone-on-tone 3D botanical embossed damask pattern (highlight + debossed shadow) */}
        <pattern
          id="damask-emboss"
          width="260"
          height="260"
          patternUnits="userSpaceOnUse"
        >
          {/* Base velvet crimson */}
          <rect width="260" height="260" fill="#780D20" />

          {/* Subtle paper fiber noise lines */}
          <path
            d="M0 40H260M0 120H260M0 200H260"
            stroke="#8F162C"
            strokeWidth="0.6"
            opacity="0.22"
          />

          {/* Embossed Botanical Rose & Foliage Cluster — Deep Shadow Layer (+2,+3) */}
          <g transform="translate(2,3)" opacity="0.58">
            {/* Central blooming rose */}
            <circle cx="130" cy="130" r="44" fill="#3D040E" />
            <path
              d="M130 74C148 92 162 110 130 130C98 110 112 92 130 74Z"
              fill="#3D040E"
            />
            <path
              d="M130 186C148 168 162 150 130 130C98 150 112 168 130 186Z"
              fill="#3D040E"
            />
            <path
              d="M74 130C92 112 110 98 130 130C110 162 92 148 74 130Z"
              fill="#3D040E"
            />
            <path
              d="M186 130C168 112 150 98 130 130C150 162 168 148 186 130Z"
              fill="#3D040E"
            />
            {/* Corner leaves & blossoms */}
            <circle cx="0" cy="0" r="36" fill="#3D040E" />
            <circle cx="260" cy="0" r="36" fill="#3D040E" />
            <circle cx="0" cy="260" r="36" fill="#3D040E" />
            <circle cx="260" cy="260" r="36" fill="#3D040E" />
            <path
              d="M42 74C64 62 84 68 96 86C74 96 54 90 42 74Z"
              fill="#3D040E"
            />
            <path
              d="M218 74C196 62 176 68 164 86C186 96 206 90 218 74Z"
              fill="#3D040E"
            />
            <path
              d="M42 186C64 198 84 192 96 174C74 164 54 170 42 186Z"
              fill="#3D040E"
            />
            <path
              d="M218 186C196 198 176 192 164 174C186 164 206 170 218 186Z"
              fill="#3D040E"
            />
          </g>

          {/* Embossed Botanical Rose & Foliage Cluster — Top Catchlight Layer (-1.5,-1.5) */}
          <g transform="translate(-1.5,-1.5)" opacity="0.62">
            <circle cx="130" cy="130" r="42" fill="#A51F38" />
            <path
              d="M130 76C146 93 158 110 130 130C102 110 114 93 130 76Z"
              fill="#B3243E"
            />
            <path
              d="M130 184C146 167 158 150 130 130C102 150 114 167 130 184Z"
              fill="#B3243E"
            />
            <path
              d="M76 130C93 114 110 102 130 130C110 158 93 146 76 130Z"
              fill="#B3243E"
            />
            <path
              d="M184 130C167 114 150 102 130 130C150 158 167 146 184 130Z"
              fill="#B3243E"
            />
            <circle cx="0" cy="0" r="34" fill="#A51F38" />
            <circle cx="260" cy="0" r="34" fill="#A51F38" />
            <circle cx="0" cy="260" r="34" fill="#A51F38" />
            <circle cx="260" cy="260" r="34" fill="#A51F38" />
            <path
              d="M42 74C64 62 84 68 96 86C74 96 54 90 42 74Z"
              fill="#A51F38"
            />
            <path
              d="M218 74C196 62 176 68 164 86C186 96 206 90 218 74Z"
              fill="#A51F38"
            />
            <path
              d="M42 186C64 198 84 192 96 174C74 164 54 170 42 186Z"
              fill="#A51F38"
            />
            <path
              d="M218 186C196 198 176 192 164 174C186 164 206 170 218 186Z"
              fill="#A51F38"
            />
          </g>

          {/* Main Sculpted Mid-Tone Velvet Petals */}
          <g>
            <circle cx="130" cy="130" r="39" fill="#821126" />
            <circle
              cx="130"
              cy="130"
              r="28"
              fill="#8B142A"
              stroke="#520816"
              strokeWidth="1.2"
            />
            <circle
              cx="130"
              cy="130"
              r="16"
              fill="#7A0E22"
              stroke="#A9223B"
              strokeWidth="1.1"
            />
            <circle cx="130" cy="130" r="6" fill="#9D1C34" />
            {/* Delicate curling filigree stems */}
            <path
              d="M26 130C46 112 62 112 76 130C62 148 46 148 26 130Z"
              fill="#861228"
              stroke="#4B0713"
              strokeWidth="0.9"
            />
            <path
              d="M234 130C214 112 198 112 184 130C198 148 214 148 234 130Z"
              fill="#861228"
              stroke="#4B0713"
              strokeWidth="0.9"
            />
            <path
              d="M130 26C112 46 112 62 130 76C148 62 148 46 130 26Z"
              fill="#861228"
              stroke="#4B0713"
              strokeWidth="0.9"
            />
            <path
              d="M130 234C112 214 112 198 130 184C148 198 148 214 130 234Z"
              fill="#861228"
              stroke="#4B0713"
              strokeWidth="0.9"
            />
            <circle cx="0" cy="0" r="31" fill="#821126" />
            <circle cx="260" cy="0" r="31" fill="#821126" />
            <circle cx="0" cy="260" r="31" fill="#821126" />
            <circle cx="260" cy="260" r="31" fill="#821126" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#damask-emboss)" />
    </svg>
  );

  const flapTransition = {
    duration: 0.98,
    ease: [0.65, 0, 0.25, 1] as const,
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Enveloppe d'invitation de Daba Diarra et Daniel Dione"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35 } }}
          className="fixed inset-0 z-[120] overflow-hidden select-none"
        >
          {/* ===============================================================
              LEFT FLAP (slides outward left)
             =============================================================== */}
          <motion.div
            initial={{ x: "0%" }}
            animate={phase === "parting" ? { x: "-104%" } : { x: "0%" }}
            transition={flapTransition}
            className="pointer-events-none absolute inset-0 z-10 will-change-transform"
            style={{
              clipPath: "polygon(0 0, 50.2% 50%, 0 100%)",
              filter: "drop-shadow(10px 0 24px rgba(18,2,6,0.72))",
            }}
          >
            <div className="relative size-full bg-[#740C1E]">
              {embossedPatternSvg}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(35,3,10,0.45) 0%, rgba(165,30,52,0.08) 42%, rgba(28,2,8,0.52) 51%)",
                }}
              />
            </div>
          </motion.div>

          {/* ===============================================================
              RIGHT FLAP (slides outward right)
             =============================================================== */}
          <motion.div
            initial={{ x: "0%" }}
            animate={phase === "parting" ? { x: "104%" } : { x: "0%" }}
            transition={flapTransition}
            className="pointer-events-none absolute inset-0 z-10 will-change-transform"
            style={{
              clipPath: "polygon(100% 0, 100% 100%, 49.8% 50%)",
              filter: "drop-shadow(-10px 0 24px rgba(18,2,6,0.72))",
            }}
          >
            <div className="relative size-full bg-[#700B1D]">
              {embossedPatternSvg}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(270deg, rgba(35,3,10,0.48) 0%, rgba(165,30,52,0.08) 42%, rgba(28,2,8,0.55) 51%)",
                }}
              />
            </div>
          </motion.div>

          {/* ===============================================================
              BOTTOM FLAP (slides outward downward)
             =============================================================== */}
          <motion.div
            initial={{ y: "0%" }}
            animate={phase === "parting" ? { y: "104%" } : { y: "0%" }}
            transition={flapTransition}
            className="pointer-events-none absolute inset-0 z-20 will-change-transform"
            style={{
              clipPath: "polygon(0 100%, 50% 49.5%, 100% 100%)",
              filter: "drop-shadow(0 -12px 26px rgba(18,2,6,0.72))",
            }}
          >
            <div className="relative size-full bg-[#7A0E21]">
              {embossedPatternSvg}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(0deg, rgba(24,2,7,0.62) 0%, rgba(160,28,50,0.08) 46%, rgba(45,4,12,0.52) 100%)",
                }}
              />
            </div>
          </motion.div>

          {/* ===============================================================
              TOP FLAP (slides outward upward — dominant front overlap)
             =============================================================== */}
          <motion.div
            initial={{ y: "0%" }}
            animate={phase === "parting" ? { y: "-104%" } : { y: "0%" }}
            transition={flapTransition}
            className="pointer-events-none absolute inset-0 z-30 will-change-transform"
            style={{
              clipPath: "polygon(0 0, 100% 0, 50% 51.2%)",
              filter: "drop-shadow(0 18px 34px rgba(12,1,4,0.82))",
            }}
          >
            <div className="relative size-full bg-[#801024]">
              {embossedPatternSvg}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(24,2,7,0.48) 0%, rgba(180,35,60,0.12) 48%, rgba(28,3,8,0.55) 100%)",
                }}
              />
            </div>
          </motion.div>

          {/* ===============================================================
              CRISP DIAGONAL X-FOLD BEVEL LINES (disappear cleanly as flaps part)
             =============================================================== */}
          <motion.svg
            aria-hidden="true"
            animate={{ opacity: phase === "parting" ? 0 : 1 }}
            transition={{ duration: 0.2 }}
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 z-30 size-full"
          >
            <line
              x1="0"
              y1="0"
              x2="50"
              y2="51.2"
              stroke="rgba(243,217,177,0.22)"
              strokeWidth="0.22"
            />
            <line
              x1="100"
              y1="0"
              x2="50"
              y2="51.2"
              stroke="rgba(243,217,177,0.22)"
              strokeWidth="0.22"
            />
            <line
              x1="0"
              y1="100"
              x2="50"
              y2="49.5"
              stroke="rgba(24,2,7,0.55)"
              strokeWidth="0.28"
            />
            <line
              x1="100"
              y1="100"
              x2="50"
              y2="49.5"
              stroke="rgba(24,2,7,0.55)"
              strokeWidth="0.28"
            />
          </motion.svg>

          {/* ===============================================================
              CENTER INTERACTIVE 3D MOLTEN WAX SEAL (TAP / CLICK TO OPEN)
             =============================================================== */}
          <motion.div
            animate={
              phase === "sealed"
                ? { scale: 1, opacity: 1 }
                : phase === "breaking"
                  ? { scale: 1.14, opacity: 0.9 }
                  : { scale: 1.38, opacity: 0 }
            }
            transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 z-40 flex flex-col items-center justify-center px-6"
          >
            {/* Optional Personalized Guest Whisper above the Seal */}
            {recipientLabel && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15, duration: 0.6 }}
                className="mb-8 text-center"
              >
                <p className="text-[11px] uppercase tracking-[0.3em] text-champagne-clair/80">
                  Invitation personnelle
                </p>
                <p className="script mt-1 text-4xl text-champagne-clair drop-shadow-[0_4px_14px_rgba(0,0,0,0.65)] sm:text-5xl">
                  {recipientLabel}
                </p>
              </motion.div>
            )}

            {/* Glossy 3D Wax Seal + Rotating Circular Invitation Ring */}
            <div className="relative flex h-64 w-64 items-center justify-center sm:h-80 sm:w-80">
              {/* Rotating Circular Couture Invitation Text Orbiting the Wax Seal */}
              <svg
                viewBox="0 0 320 320"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 size-full animate-[spin_28s_linear_infinite]"
              >
                <defs>
                  <path
                    id="seal-orbit-circle"
                    d="M 160,160 m -126,0 a 126,126 0 1,1 252,0 a 126,126 0 1,1 -252,0"
                  />
                </defs>
                {/* Delicate inner & outer golden orbital rings */}
                <circle
                  cx="160"
                  cy="160"
                  r="142"
                  fill="none"
                  stroke="rgba(243,217,177,0.22)"
                  strokeWidth="0.8"
                  strokeDasharray="3 6"
                />
                <circle
                  cx="160"
                  cy="160"
                  r="110"
                  fill="none"
                  stroke="rgba(243,217,177,0.28)"
                  strokeWidth="0.7"
                />
                <text
                  fill="#F3D9B1"
                  fontSize="10.2"
                  fontWeight="500"
                  letterSpacing="2.35"
                  style={{ fontFamily: "var(--font-sans)" }}
                >
                  <textPath href="#seal-orbit-circle" startOffset="0%">
                    ✦ NOUS AVONS LE PLAISIR DE VOUS INVITER À NOTRE MARIAGE · ÉGLISE UNIVERSELLE PARCELLES · NOTRE DAME DU LIBAN ·
                  </textPath>
                </text>
              </svg>

              <button
                type="button"
                onClick={handleBreakSeal}
                aria-label="Touchez le sceau de cire pour ouvrir l'invitation de Daba Diarra et Daniel Dione"
                className="group relative z-10 flex h-36 w-36 cursor-pointer items-center justify-center rounded-full focus-visible:outline-champagne-clair sm:h-44 sm:w-44"
              >
                {/* Soft breathing golden pulse ring */}
                <span className="pointer-events-none absolute -inset-4 animate-ping rounded-full bg-champagne-clair/16 [animation-duration:2.8s]" />
                <span className="pointer-events-none absolute -inset-2 rounded-full border border-champagne-clair/28 transition duration-500 group-hover:scale-110 group-hover:border-champagne-clair/60" />

                {/* High-Craft Glossy Sculpted Molten Wax Seal SVG */}
                <svg
                  viewBox="0 0 220 220"
                  className="size-full drop-shadow-[0_22px_34px_rgba(12,1,4,0.85)] transition-transform duration-500 group-hover:scale-105 group-active:scale-95"
                >
                  <defs>
                    <radialGradient id="glossWaxBase" cx="35%" cy="28%" r="72%">
                      <stop offset="0%" stopColor="#C82842" />
                      <stop offset="42%" stopColor="#941429" />
                      <stop offset="82%" stopColor="#5D0817" />
                      <stop offset="100%" stopColor="#38030C" />
                    </radialGradient>
                    <radialGradient id="waxRimShade" cx="65%" cy="72%" r="65%">
                      <stop offset="0%" stopColor="rgba(255,215,175,0.22)" />
                      <stop offset="60%" stopColor="rgba(0,0,0,0)" />
                      <stop offset="100%" stopColor="rgba(22,2,6,0.55)" />
                    </radialGradient>
                    <linearGradient id="goldFoilText" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#FFF1D0" />
                      <stop offset="48%" stopColor="#E4BE7E" />
                      <stop offset="100%" stopColor="#B88743" />
                    </linearGradient>
                  </defs>

                  <path
                    d="M112 12C134 10 156 18 173 31C191 45 204 64 208 87C213 111 207 137 194 158C181 179 162 195 138 203C114 211 87 210 64 199C41 189 23 171 15 147C7 124 9 96 18 73C27 50 45 31 68 20C82 14 97 13 112 12Z"
                    fill="url(#glossWaxBase)"
                  />
                  <path
                    d="M112 12C134 10 156 18 173 31C191 45 204 64 208 87C213 111 207 137 194 158C181 179 162 195 138 203C114 211 87 210 64 199C41 189 23 171 15 147C7 124 9 96 18 73C27 50 45 31 68 20C82 14 97 13 112 12Z"
                    fill="url(#waxRimShade)"
                  />
                  <path
                    d="M46 66C58 43 81 28 109 26"
                    stroke="rgba(255,240,225,0.42)"
                    strokeWidth="5"
                    strokeLinecap="round"
                    fill="none"
                  />
                  <circle
                    cx="110"
                    cy="110"
                    r="69"
                    fill="#7A0E21"
                    stroke="#3F040E"
                    strokeWidth="3.5"
                  />
                  <circle
                    cx="110"
                    cy="110"
                    r="64"
                    fill="none"
                    stroke="url(#goldFoilText)"
                    strokeWidth="1.6"
                    opacity="0.88"
                  />

                  <g transform="translate(36, 36) scale(0.925)">
                    <path
                      d="M75 36V124M75 36H69C44 36 29 53 29 80C29 107 44 124 69 124H75"
                      stroke="url(#goldFoilText)"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M75 46H70C52 46 40 59 40 80C40 101 52 114 70 114H75"
                      stroke="url(#goldFoilText)"
                      strokeWidth="1.35"
                      opacity="0.85"
                    />
                    <path
                      d="M85 36V124M85 36H91C116 36 131 53 131 80C131 107 116 124 91 124H85"
                      stroke="url(#goldFoilText)"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M85 46H90C108 46 120 59 120 80C120 101 108 114 90 114H85"
                      stroke="url(#goldFoilText)"
                      strokeWidth="1.35"
                      opacity="0.85"
                    />
                    <path
                      d="M80 68L82.3 77.7L92 80L82.3 82.3L80 92L77.7 82.3L68 80L77.7 77.7L80 68Z"
                      fill="#FFF1D0"
                    />
                  </g>
                </svg>
              </button>
            </div>

            {/* Whisper Instruction below the Seal */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.7 }}
              className="mt-5 text-center text-[11px] font-medium uppercase tracking-[0.34em] text-champagne-clair/90 drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)] sm:text-xs"
            >
              Touchez le sceau pour ouvrir
            </motion.p>

            <p className="mt-2 font-display text-sm italic text-blanc/65">
              Daba Diarra &amp; Daniel Dione · 16 Janvier 2027
            </p>
          </motion.div>

          {/* Discreet accessibility skip in top-right */}
          {onSkip && phase === "sealed" && (
            <button
              type="button"
              onClick={onSkip}
              className="absolute right-6 top-6 z-50 rounded-full border border-champagne-clair/30 bg-bordeaux-nuit/50 px-4 py-1.5 text-[10.5px] uppercase tracking-[0.2em] text-champagne-clair/80 backdrop-blur-sm transition hover:border-champagne-clair hover:text-champagne-clair"
            >
              Passer
            </button>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
