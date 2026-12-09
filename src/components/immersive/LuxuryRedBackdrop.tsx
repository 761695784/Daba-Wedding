"use client";

import { useId } from "react";

interface LuxuryRedBackdropProps {
  variant?: "nuit" | "bordeaux";
  showWatermark?: boolean;
}

/**
 * FOND COUTURE BORDEAUX FILIGRANÉ
 * Enrichit chaque section rouge/bordeaux d'un motif floral damassé ton sur ton,
 * d'un filigrane monumental du monogramme D·D et de halos champagne lumineux.
 */
export function LuxuryRedBackdrop({
  variant = "nuit",
  showWatermark = true,
}: LuxuryRedBackdropProps) {
  const uid = useId().replace(/:/g, "");
  const patternId = `filigree-${uid}`;

  const strokeColor =
    variant === "bordeaux"
      ? "rgba(243, 217, 177, 0.14)"
      : "rgba(243, 217, 177, 0.1)";
  const petalFill =
    variant === "bordeaux"
      ? "rgba(59, 11, 19, 0.24)"
      : "rgba(150, 24, 46, 0.22)";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Warm multi-point ruby & champagne ambient glow */}
      <div
        className="absolute inset-0"
        style={{
          background:
            variant === "bordeaux"
              ? "radial-gradient(58% 48% at 15% 20%, rgba(243,217,177,0.16), transparent 65%), radial-gradient(55% 55% at 88% 82%, rgba(45,6,13,0.6), transparent 68%)"
              : "radial-gradient(52% 46% at 50% 18%, rgba(162,28,50,0.34), transparent 66%), radial-gradient(48% 44% at 85% 85%, rgba(243,217,177,0.12), transparent 62%), radial-gradient(42% 42% at 12% 76%, rgba(128,22,36,0.3), transparent 64%)",
        }}
      />

      {/* Fine Botanical Damask & Diamond Filigree Pattern */}
      <svg className="absolute inset-0 size-full opacity-90">
        <defs>
          <pattern
            id={patternId}
            width="220"
            height="220"
            patternUnits="userSpaceOnUse"
          >
            {/* Delicate couture diamond lattice */}
            <path
              d="M110 8L212 110L110 212L8 110Z"
              fill="none"
              stroke={strokeColor}
              strokeWidth="0.7"
            />
            <circle
              cx="110"
              cy="110"
              r="58"
              fill="none"
              stroke={strokeColor}
              strokeWidth="0.6"
              strokeDasharray="2 6"
            />
            {/* Tone-on-tone blooming botanical petals */}
            <path
              d="M110 56C125 76 135 92 110 110C85 92 95 76 110 56Z"
              fill={petalFill}
              stroke={strokeColor}
              strokeWidth="0.55"
            />
            <path
              d="M110 164C125 144 135 128 110 110C85 128 95 144 110 164Z"
              fill={petalFill}
              stroke={strokeColor}
              strokeWidth="0.55"
            />
            <path
              d="M56 110C76 95 92 85 110 110C92 135 76 125 56 110Z"
              fill={petalFill}
              stroke={strokeColor}
              strokeWidth="0.55"
            />
            <path
              d="M164 110C144 95 128 85 110 110C128 135 144 125 164 110Z"
              fill={petalFill}
              stroke={strokeColor}
              strokeWidth="0.55"
            />
            {/* Corner leaves */}
            <path
              d="M0 0C22 8 34 22 42 42C22 34 8 22 0 0Z"
              fill={petalFill}
            />
            <path
              d="M220 0C198 8 186 22 178 42C198 34 212 22 220 0Z"
              fill={petalFill}
            />
            <path
              d="M0 220C22 212 34 198 42 178C22 186 8 198 0 220Z"
              fill={petalFill}
            />
            <path
              d="M220 220C198 212 186 198 178 178C198 186 212 198 220 220Z"
              fill={petalFill}
            />
            {/* Center tiny 4-point star */}
            <path
              d="M110 103L111.8 108.2L117 110L111.8 111.8L110 117L108.2 111.8L103 110L108.2 108.2Z"
              fill="rgba(243,217,177,0.22)"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>

      {/* Monumental Subtle Monogram D·D Watermark */}
      {showWatermark && (
        <svg
          viewBox="0 0 160 160"
          fill="none"
          className="absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 opacity-[0.065] sm:h-[720px] sm:w-[720px]"
        >
          <circle cx="80" cy="80" r="71" stroke="#F3D9B1" strokeWidth="0.9" />
          <path d="M80 12L148 80L80 148L12 80L80 12Z" stroke="#F3D9B1" strokeWidth="0.7" />
          <path
            d="M75 34V126M75 34H69C43 34 27 52 27 80C27 108 43 126 69 126H75M75 43H70C50 43 37 57 37 80C37 103 50 117 70 117H75"
            stroke="#F3D9B1"
            strokeWidth="1.8"
          />
          <path
            d="M85 34V126M85 34H91C117 34 133 52 133 80C133 108 117 126 91 126H85M85 43H90C110 43 123 57 123 80C123 103 110 117 90 117H85"
            stroke="#F3D9B1"
            strokeWidth="1.8"
          />
          <path
            d="M80 68L82.2 77.8L92 80L82.2 82.2L80 92L77.8 82.2L68 80L77.8 77.8L80 68Z"
            fill="#F3D9B1"
          />
        </svg>
      )}
    </div>
  );
}
