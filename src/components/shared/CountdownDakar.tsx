"use client";

import { useEffect, useState } from "react";
import { useWeddingStore } from "@/components/providers/WeddingStoreProvider";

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
    const elapsedDays = Math.floor(Math.abs(diff) / (1000 * 60 * 60 * 24));
    return { days: elapsedDays, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isPast: false,
  };
}

export function CountdownDakar({
  variant = "dark",
  compact = false,
}: {
  variant?: "dark" | "light";
  compact?: boolean;
}) {
  const { data } = useWeddingStore();
  const [parts, setParts] = useState<TimeParts | null>(null);

  useEffect(() => {
    const update = () => setParts(computeDakarDiff(data.settings.weddingDateISO));
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, [data.settings.weddingDateISO]);

  const numClass = variant === "dark" ? "text-blanc" : "text-bordeaux-nuit";
  const labelClass =
    variant === "dark" ? "text-champagne-clair/85" : "text-taupe";
  const pillClass =
    variant === "dark"
      ? "border-blanc/18 bg-bordeaux-nuit/35"
      : "border-bordeaux/12 bg-ivoire";

  if (!parts) {
    return (
      <div className={`grid grid-cols-4 gap-3 sm:gap-4 ${compact ? "max-w-sm" : "max-w-xl"}`}>
        {["Jours", "Heures", "Min", "Sec"].map((lbl) => (
          <div key={lbl} className={`rounded-2xl border px-4 py-3 text-center ${pillClass}`}>
            <span className={`block font-display text-2xl sm:text-4xl ${numClass}`}>
              --
            </span>
            <span className={`mt-1 block text-[10px] uppercase tracking-[0.2em] ${labelClass}`}>
              {lbl}
            </span>
          </div>
        ))}
      </div>
    );
  }

  if (parts.isPast || data.settings.mode === "after") {
    return (
      <div
        className={`rounded-2xl border px-6 py-4 ${pillClass} ${
          variant === "dark" ? "text-blanc" : "text-encre"
        }`}
      >
        <p className="text-[11px] uppercase tracking-[0.22em] text-champagne-clair">
          Rétrospective · Africa/Dakar
        </p>
        <p className="mt-1 font-display text-2xl italic">
          {parts.isPast
            ? `Mariés depuis ${parts.days} jour${parts.days > 1 ? "s" : ""} — L'album vivant`
            : "Mode Album & Mémoire actif — Revivez chaque instant"}
        </p>
      </div>
    );
  }

  const units = [
    { value: String(parts.days).padStart(2, "0"), label: "Jours" },
    { value: String(parts.hours).padStart(2, "0"), label: "Heures" },
    { value: String(parts.minutes).padStart(2, "0"), label: "Minutes" },
    { value: String(parts.seconds).padStart(2, "0"), label: "Secondes" },
  ];

  return (
    <div aria-live="off" className="w-full max-w-xl">
      <div className={`grid grid-cols-4 gap-2.5 sm:gap-4 ${compact ? "max-w-sm" : ""}`}>
        {units.map((u) => (
          <div
            key={u.label}
            className={`rounded-2xl border px-3 py-3.5 text-center backdrop-blur-sm sm:px-5 sm:py-4 ${pillClass}`}
          >
            <span
              className={`block font-display tabular-nums ${
                compact ? "text-2xl sm:text-3xl" : "text-3xl sm:text-5xl"
              } font-normal ${numClass}`}
            >
              {u.value}
            </span>
            <span
              className={`mt-1 block text-[10px] uppercase tracking-[0.18em] ${labelClass}`}
            >
              {u.label}
            </span>
          </div>
        ))}
      </div>
      <p
        className={`mt-3 text-center text-[11px] uppercase tracking-[0.2em] ${
          variant === "dark" ? "text-blanc/60" : "text-taupe"
        }`}
      >
        Heure de Dakar (UTC+0) · {data.settings.weddingDateDisplay}
      </p>
    </div>
  );
}
