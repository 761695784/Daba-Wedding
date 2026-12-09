"use client";

import { motion } from "motion/react";

type MonogramTone = "brass" | "dark" | "light" | "mono" | "bordeaux";

interface MonogramProps {
  tone?: MonogramTone;
  size?: number;
  animated?: boolean;
  className?: string;
}

const TONE_MAP: Record<
  MonogramTone,
  { stroke: string; star: string; frameOpacity: number }
> = {
  brass: { stroke: "#F3D9B1", star: "#D4AF7C", frameOpacity: 0.55 },
  bordeaux: { stroke: "#801624", star: "#D4AF7C", frameOpacity: 0.45 },
  dark: { stroke: "#502212", star: "#801624", frameOpacity: 0.38 },
  light: { stroke: "#FFFFFF", star: "#F3D9B1", frameOpacity: 0.45 },
  mono: { stroke: "currentColor", star: "currentColor", frameOpacity: 0.5 },
};

export function Monogram({
  tone = "brass",
  size = 64,
  animated = false,
  className = "",
}: MonogramProps) {
  const palette = TONE_MAP[tone];

  if (!animated) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 160 160"
        fill="none"
        className={className}
        role="img"
        aria-label="Monogramme Daba Diarra et Daniel Dione"
      >
        {/* Outer couture medallion ring + delicate woven diamond */}
        <circle
          cx="80"
          cy="80"
          r="71"
          stroke={palette.stroke}
          strokeWidth="0.9"
          opacity={palette.frameOpacity}
        />
        <path
          d="M80 12L148 80L80 148L12 80L80 12Z"
          stroke={palette.stroke}
          strokeWidth="0.7"
          opacity={palette.frameOpacity * 0.65}
        />
        <circle cx="80" cy="12" r="1.8" fill={palette.star} />
        <circle cx="80" cy="148" r="1.8" fill={palette.star} />

        {/* Left Double-D — Daba Diarra */}
        <path
          d="M75 34V126"
          stroke={palette.stroke}
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <path
          d="M75 34H69C43 34 27 52 27 80C27 108 43 126 69 126H75"
          stroke={palette.stroke}
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M75 43H70C50 43 37 57 37 80C37 103 50 117 70 117H75"
          stroke={palette.stroke}
          strokeWidth="1"
          opacity="0.78"
        />
        <path
          d="M68 34H78M68 126H78"
          stroke={palette.stroke}
          strokeWidth="1.2"
          strokeLinecap="round"
        />

        {/* Right Double-D — Daniel Dione */}
        <path
          d="M85 34V126"
          stroke={palette.stroke}
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <path
          d="M85 34H91C117 34 133 52 133 80C133 108 117 126 91 126H85"
          stroke={palette.stroke}
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M85 43H90C110 43 123 57 123 80C123 103 110 117 90 117H85"
          stroke={palette.stroke}
          strokeWidth="1"
          opacity="0.78"
        />
        <path
          d="M82 34H92M82 126H92"
          stroke={palette.stroke}
          strokeWidth="1.2"
          strokeLinecap="round"
        />

        {/* Central celestial star */}
        <path
          d="M80 68L82.2 77.8L92 80L82.2 82.2L80 92L77.8 82.2L68 80L77.8 77.8L80 68Z"
          fill={palette.star}
        />
      </svg>
    );
  }

  const drawTransition = (delay: number, duration = 1.15) => ({
    pathLength: { delay, duration, ease: [0.16, 1, 0.3, 1] as const },
    opacity: { delay, duration: 0.3 },
  });

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 160 160"
      fill="none"
      className={className}
      role="img"
      aria-label="Monogramme animé Daba Diarra et Daniel Dione"
    >
      <motion.circle
        cx="80"
        cy="80"
        r="71"
        stroke={palette.stroke}
        strokeWidth="0.9"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: palette.frameOpacity }}
        transition={drawTransition(0.1, 1.25)}
      />
      <motion.path
        d="M80 12L148 80L80 148L12 80L80 12Z"
        stroke={palette.stroke}
        strokeWidth="0.7"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: palette.frameOpacity * 0.65 }}
        transition={drawTransition(0.3, 1.15)}
      />

      {/* Left D.D. */}
      <motion.path
        d="M75 34V126"
        stroke={palette.stroke}
        strokeWidth="1.75"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={drawTransition(0.28, 0.8)}
      />
      <motion.path
        d="M75 34H69C43 34 27 52 27 80C27 108 43 126 69 126H75"
        stroke={palette.stroke}
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={drawTransition(0.45, 0.95)}
      />
      <motion.path
        d="M75 43H70C50 43 37 57 37 80C37 103 50 117 70 117H75"
        stroke={palette.stroke}
        strokeWidth="1"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 0.78 }}
        transition={drawTransition(0.62, 0.85)}
      />

      {/* Right D.D. */}
      <motion.path
        d="M85 34V126"
        stroke={palette.stroke}
        strokeWidth="1.75"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={drawTransition(0.28, 0.8)}
      />
      <motion.path
        d="M85 34H91C117 34 133 52 133 80C133 108 117 126 91 126H85"
        stroke={palette.stroke}
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={drawTransition(0.45, 0.95)}
      />
      <motion.path
        d="M85 43H90C110 43 123 57 123 80C123 103 110 117 90 117H85"
        stroke={palette.stroke}
        strokeWidth="1"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 0.78 }}
        transition={drawTransition(0.62, 0.85)}
      />

      <motion.path
        d="M80 68L82.2 77.8L92 80L82.2 82.2L80 92L77.8 82.2L68 80L77.8 77.8L80 68Z"
        fill={palette.star}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformOrigin: "80px 80px" }}
      />
    </svg>
  );
}

export function WaxSealEmblem({
  size = 86,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 180 180"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="waxSealBordeaux" cx="34%" cy="28%" r="74%">
          <stop offset="0%" stopColor="#A62235" />
          <stop offset="54%" stopColor="#801624" />
          <stop offset="100%" stopColor="#420A13" />
        </radialGradient>
      </defs>
      <path
        d="M90 10C106 9 124 16 138 25C153 35 164 51 168 69C172 88 168 108 159 125C149 143 135 157 116 164C98 171 78 171 60 164C42 156 26 144 17 127C8 109 8 88 13 69C19 50 31 33 48 23C62 15 76 11 90 10Z"
        fill="url(#waxSealBordeaux)"
      />
      <circle
        cx="90"
        cy="90"
        r="62"
        stroke="#F3D9B1"
        strokeWidth="1.35"
        opacity="0.78"
      />
      <circle
        cx="90"
        cy="90"
        r="56"
        stroke="#3B0B13"
        strokeWidth="1.3"
        opacity="0.55"
      />
      <g transform="translate(26, 26) scale(0.8)">
        <path
          d="M75 34V126M75 34H69C43 34 27 52 27 80C27 108 43 126 69 126H75"
          stroke="#F3D9B1"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <path
          d="M75 44H70C51 44 38 58 38 80C38 102 51 116 70 116H75"
          stroke="#F3D9B1"
          strokeWidth="1.25"
          opacity="0.82"
        />
        <path
          d="M85 34V126M85 34H91C117 34 133 52 133 80C133 108 117 126 91 126H85"
          stroke="#F3D9B1"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <path
          d="M85 44H90C109 44 122 58 122 80C122 102 109 116 90 116H85"
          stroke="#F3D9B1"
          strokeWidth="1.25"
          opacity="0.82"
        />
        <path
          d="M80 68L82.2 77.8L92 80L82.2 82.2L80 92L77.8 82.2L68 80L77.8 77.8L80 68Z"
          fill="#F3D9B1"
        />
      </g>
    </svg>
  );
}
