"use client";

import { useEffect, useState } from "react";
import { ExternalLink, MapPin } from "lucide-react";
import { Monogram } from "@/components/brand/Monogram";
import { useWeddingStore } from "@/components/providers/WeddingStoreProvider";
import { WEDDING_VENUE_MAPS } from "@/lib/data/demo-data";

interface TimeParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

function computeDakarDiff(targetISO: string): TimeParts {
  const targetMs = new Date(targetISO).getTime();
  const diff = targetMs - Date.now();
  if (diff <= 0) {
    return {
      days: Math.floor(Math.abs(diff) / (1000 * 60 * 60 * 24)),
      hours: 0,
      minutes: 0,
      seconds: 0,
      isPast: true,
    };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isPast: false,
  };
}

/**
 * COMPTE À REBOURS HAUTE COUTURE (HERO CENTERPIECE)
 * Écrin verre-velours & filet or champagne remplaçant l'ancien badge prénom.
 */
export function HeroCountdownCard() {
  const { data } = useWeddingStore();
  const [parts, setParts] = useState<TimeParts | null>(null);

  useEffect(() => {
    const update = () => setParts(computeDakarDiff(data.settings.weddingDateISO));
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, [data.settings.weddingDateISO]);

  const units = [
    {
      value: parts ? String(parts.days).padStart(2, "0") : "--",
      label: "Jours",
    },
    {
      value: parts ? String(parts.hours).padStart(2, "0") : "--",
      label: "Heures",
    },
    {
      value: parts ? String(parts.minutes).padStart(2, "0") : "--",
      label: "Min",
    },
    {
      value: parts ? String(parts.seconds).padStart(2, "0") : "--",
      label: "Sec",
    },
  ];

  return (
    <div className="relative overflow-hidden rounded-[1.75rem] border border-champagne-clair/40 bg-bordeaux-nuit/64 p-5 text-center shadow-[0_28px_70px_rgba(24,2,7,0.52)] backdrop-blur-xl sm:p-7">
      {/* Inner delicate gold couture frame */}
      <div className="pointer-events-none absolute inset-2.5 rounded-[1.25rem] border border-champagne-clair/18" />

      {/* Warm inner highlight glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 left-1/2 h-32 w-56 -translate-x-1/2 rounded-full bg-champagne-clair/18 blur-2xl"
      />

      <div className="relative z-10">
        <div className="flex items-center justify-center gap-2.5">
          <Monogram tone="brass" size={28} />
          <p className="script text-2xl text-champagne-clair sm:text-3xl">
            Le grand jour approche
          </p>
        </div>

        {parts?.isPast ? (
          <p className="mt-4 font-display text-3xl italic text-blanc">
            Unis depuis {parts.days} jour{parts.days > 1 ? "s" : ""}
          </p>
        ) : (
          <div className="mt-4 grid grid-cols-4 divide-x divide-champagne-clair/20">
            {units.map((u) => (
              <div key={u.label} className="px-1.5 py-1 sm:px-2.5">
                <span className="block font-display text-3xl font-normal leading-none tabular-nums text-blanc drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)] sm:text-4xl">
                  {u.value}
                </span>
                <span className="mt-1.5 block text-[9.5px] uppercase tracking-[0.2em] text-champagne-clair/85">
                  {u.label}
                </span>
              </div>
            ))}
          </div>
        )}

        <div className="weft-rule mx-auto my-4 w-44 opacity-70" />

        <p className="font-display text-lg text-blanc sm:text-xl">
          Samedi 16 Janvier 2027 · 16h00
        </p>
        <div className="mt-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-[11px] uppercase tracking-[0.14em] text-champagne-clair/90">
          <a
            href={WEDDING_VENUE_MAPS.eglise}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 underline decoration-champagne-clair/40 underline-offset-4 transition hover:text-blanc"
          >
            <MapPin className="h-3 w-3 shrink-0" />
            <span>Église Universelle Parcelles</span>
            <ExternalLink className="h-2.5 w-2.5 shrink-0 opacity-80" />
          </a>
          <span aria-hidden="true" className="opacity-45">
            ·
          </span>
          <a
            href={WEDDING_VENUE_MAPS.reception}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 underline decoration-champagne-clair/40 underline-offset-4 transition hover:text-blanc"
          >
            <MapPin className="h-3 w-3 shrink-0" />
            <span>Notre Dame du Liban</span>
            <ExternalLink className="h-2.5 w-2.5 shrink-0 opacity-80" />
          </a>
        </div>
      </div>
    </div>
  );
}
