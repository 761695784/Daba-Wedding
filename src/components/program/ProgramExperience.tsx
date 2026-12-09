"use client";

import Link from "next/link";
import {
  ArrowRight,
  CalendarPlus,
  Clock,
  Compass,
  Info,
  MapPin,
  Shirt,
} from "lucide-react";
import { CountdownDakar } from "@/components/shared/CountdownDakar";
import { useWeddingStore } from "@/components/providers/WeddingStoreProvider";
import { CHAPTER_STATUS_META, generateICSFile } from "@/lib/data/repository";

export function ProgramExperience() {
  const { data } = useWeddingStore();
  const chapters = data.chapters
    .filter((c) => CHAPTER_STATUS_META[c.status].isPubliclyVisible)
    .sort((a, b) => a.order - b.order);

  const handleDownloadICS = () => {
    const ics = generateICSFile({
      title: "Mariage de Daba Diarra & Daniel Dione",
      description:
        "Samedi 16 janvier 2027 à 16h à l'Église Universelle Parcelles, suivi de la réception à la salle Notre Dame du Liban, Dakar.",
      location: "Église Universelle Parcelles & Notre Dame du Liban, Dakar",
      startUTC: "20270116T160000Z",
      endUTC: "20270116T233000Z",
    });
    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "programme-mariage-daba-daniel-2027.ics";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-paper-grain pb-24 pt-28 sm:pt-36">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Header + Countdown */}
        <div className="grid grid-cols-1 items-end gap-10 border-b border-ink/12 pb-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.34em] text-brass-deep">
              Carnet de route · {data.settings.timezone}
            </p>
            <h1 className="mt-4 font-display text-5xl font-light text-ink sm:text-7xl">
              Le Programme du Mariage
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
              Date principale communiquée :{" "}
              <strong className="font-medium text-ink">
                {data.settings.weddingDateDisplay}
              </strong>{" "}
              à{" "}
              <strong className="font-medium text-ink">
                {data.settings.locationShort}, Sénégal
              </strong>
              . Les horaires exacts et adresses détaillées des paroisses et
              salles seront mis à jour ici et sur les invitations individuelles.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="border border-ink/12 bg-paper p-6 sm:p-8">
              <CountdownDakar variant="light" />
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleDownloadICS}
                  className="inline-flex items-center gap-2 bg-indigo-night px-5 py-3 font-mono text-[10.5px] uppercase tracking-[0.2em] text-paper transition hover:bg-brass-deep"
                >
                  <CalendarPlus className="h-4 w-4" />
                  <span>Ajouter au calendrier (.ics)</span>
                </button>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Parcelles+Assainies,+Dakar,+Senegal"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-ink/20 px-4 py-3 font-mono text-[10.5px] uppercase tracking-[0.2em] text-ink transition hover:border-brass hover:text-brass-deep"
                >
                  <Compass className="h-4 w-4" />
                  <span>Ouvrir Dakar (Maps)</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Chronological Steps */}
        <div className="mt-14 divide-y divide-ink/12 border-b border-ink/12">
          {chapters.map((ch) => {
            const st = CHAPTER_STATUS_META[ch.status];
            return (
              <div
                key={ch.id}
                className="grid grid-cols-1 gap-6 py-10 lg:grid-cols-12 lg:items-center"
              >
                <div className="lg:col-span-3">
                  <span className="font-mono text-xs uppercase tracking-[0.26em] text-brass-deep">
                    Étape {ch.romanNumeral}
                  </span>
                  <p className="mt-1 font-display text-2xl text-ink">
                    {ch.dateLabel}
                  </p>
                  <span className="mt-2 inline-block border border-ink/15 bg-stone/70 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                    {st.label}
                  </span>
                </div>

                <div className="lg:col-span-6">
                  <h2 className="font-display text-3xl font-light text-ink">
                    {ch.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {ch.introduction}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-xs text-ink-muted">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-brass-deep" />
                      {ch.timeLabel}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-brass-deep" />
                      {ch.venueLabel}
                    </span>
                    {ch.dressCode && (
                      <span className="inline-flex items-center gap-1.5">
                        <Shirt className="h-3.5 w-3.5 text-brass-deep" />
                        {ch.dressCode}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex justify-start lg:col-span-3 lg:justify-end">
                  <Link
                    href={`/chapitres/${ch.slug}`}
                    className="group inline-flex items-center gap-2 border border-ink/20 px-5 py-3 font-mono text-[10.5px] uppercase tracking-[0.22em] text-ink transition hover:border-indigo-night hover:bg-indigo-night hover:text-paper"
                  >
                    <span>Voir le chapitre</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Practical & Respectful Info Box */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="border border-ink/12 bg-paper p-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-brass-deep">
              Lieux officiels · 16 janvier 2027
            </p>
            <h3 className="mt-2 font-display text-2xl text-ink">
              Église Universelle Parcelles &amp; Notre Dame du Liban
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-ink-muted">
              Cérémonie religieuse à partir de 16h00 à l&apos;Église Universelle
              Parcelles (Parcelles Assainies, Dakar), suivie de la réception à
              la salle Notre Dame du Liban.
            </p>
          </div>

          <div className="border border-ink/12 bg-paper p-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-brass-deep">
              Contacts &amp; Organisation
            </p>
            <h3 className="mt-2 font-display text-2xl text-ink">
              Coordination des familles
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-ink-muted">
              Les numéros WhatsApp des référents des familles Diarra et Dione
              pourront être renseignés depuis l&apos;atelier d&apos;administration
              et rendus visibles uniquement aux invités connectés.
            </p>
          </div>

          <div className="border border-brass/35 bg-stone/60 p-6">
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.26em] text-brass-deep">
              <Info className="h-3.5 w-3.5" />
              <span>Souvenirs &amp; Livre d&apos;or</span>
            </div>
            <h3 className="mt-2 font-display text-2xl text-ink">
              Laissez un mot aux mariés
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-ink-muted">
              Déposez une bénédiction dans le livre d&apos;or ou parcourez les
              albums officiels de la dot et de la mairie.
            </p>
            <Link
              href="/livre-dor"
              className="mt-5 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-ink underline underline-offset-4 hover:text-brass-deep"
            >
              Écrire dans le livre d&apos;or →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
