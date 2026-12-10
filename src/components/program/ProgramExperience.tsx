"use client";

import Link from "next/link";
import {
  ArrowRight,
  Clock,
  ExternalLink,
  Feather,
  MapPin,
  Shirt,
} from "lucide-react";
import { CountdownDakar } from "@/components/shared/CountdownDakar";
import { useWeddingStore } from "@/components/providers/WeddingStoreProvider";
import { CHAPTER_STATUS_META } from "@/lib/data/repository";
import { WEDDING_VENUE_MAPS } from "@/lib/data/demo-data";

export function ProgramExperience() {
  const { data } = useWeddingStore();
  const chapters = data.chapters
    .filter((c) => CHAPTER_STATUS_META[c.status].isPubliclyVisible)
    .sort((a, b) => a.order - b.order);

  return (
    <div className="min-h-screen bg-paper-grain pb-24 pt-28 sm:pt-36">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Header + Countdown */}
        <div className="grid grid-cols-1 items-end gap-10 border-b border-ink/12 pb-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="script text-4xl text-bordeaux">Carnet de route</p>
            <h1 className="t-1 mt-1 text-ink">Le Programme du Mariage</h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
              Rendez-vous le{" "}
              <strong className="font-medium text-ink">
                {data.settings.weddingDateDisplay}
              </strong>{" "}
              à l&apos;
              <strong className="font-medium text-ink">
                Église Universelle Parcelles
              </strong>
              , puis à la{" "}
              <strong className="font-medium text-ink">
                Salle de Réception Notre Dame du Liban
              </strong>{" "}
              à Dakar.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-[2rem] border border-champagne/40 bg-ivoire p-6 shadow-[0_18px_50px_rgba(80,34,18,0.06)] sm:p-8">
              <CountdownDakar variant="light" />
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={WEDDING_VENUE_MAPS.eglise}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary text-xs sm:text-sm"
                >
                  <MapPin className="h-4 w-4" />
                  <span>Église Universelle Parcelles</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <a
                  href={WEDDING_VENUE_MAPS.reception}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost text-xs sm:text-sm"
                >
                  <MapPin className="h-4 w-4" />
                  <span>Salle Notre Dame du Liban</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Chronological Steps */}
        <div className="mt-14 divide-y divide-ink/12 border-b border-ink/12">
          {chapters.map((ch) => {
            const st = CHAPTER_STATUS_META[ch.status];
            const mapHref =
              ch.slug === "mariage-religieux"
                ? WEDDING_VENUE_MAPS.eglise
                : ch.slug === "la-reception"
                  ? WEDDING_VENUE_MAPS.reception
                  : null;

            return (
              <div
                key={ch.id}
                className="grid grid-cols-1 gap-6 py-10 lg:grid-cols-12 lg:items-center"
              >
                <div className="lg:col-span-3">
                  <span className="text-xs uppercase tracking-[0.26em] text-bordeaux">
                    Étape {ch.romanNumeral}
                  </span>
                  <p className="mt-1 font-display text-2xl text-ink">
                    {ch.dateLabel}
                  </p>
                  <span className="mt-2 inline-block rounded-full border border-bordeaux/20 bg-ivoire px-3 py-0.5 text-[10.5px] uppercase tracking-[0.16em] text-brun">
                    {st.label}
                  </span>
                </div>

                <div className="lg:col-span-6">
                  <h2 className="font-display text-3xl font-normal text-ink">
                    {ch.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {ch.introduction}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-xs text-ink-muted">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-bordeaux" />
                      {ch.timeLabel}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-bordeaux" />
                      {ch.venueLabel}
                    </span>
                    {ch.dressCode && (
                      <span className="inline-flex items-center gap-1.5">
                        <Shirt className="h-3.5 w-3.5 text-bordeaux" />
                        {ch.dressCode}
                      </span>
                    )}
                  </div>
                  {mapHref && (
                    <a
                      href={mapHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-bordeaux underline decoration-bordeaux/35 underline-offset-4 hover:text-encre"
                    >
                      <MapPin className="h-3.5 w-3.5" />
                      <span>Ouvrir l&apos;itinéraire sur Google Maps</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>

                <div className="flex justify-start lg:col-span-3 lg:justify-end">
                  <Link
                    href={`/chapitres/${ch.slug}`}
                    className="btn btn-ghost text-xs"
                  >
                    <span>Voir le chapitre</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Practical & Direct Map Cards */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-[1.75rem] border border-bordeaux/12 bg-ivoire p-7">
            <p className="text-[10.5px] uppercase tracking-[0.24em] text-bordeaux">
              Bénédiction Nuptiale · 16h00
            </p>
            <h3 className="mt-2 font-display text-2xl text-ink">
              Église Universelle Parcelles
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-ink-muted">
              Samedi 16 janvier 2027 à partir de 16h00 à Parcelles Assainies,
              Dakar.
            </p>
            <a
              href={WEDDING_VENUE_MAPS.eglise}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-bordeaux underline underline-offset-4 hover:text-encre"
            >
              <MapPin className="h-3.5 w-3.5" />
              <span>Localisation Google Maps →</span>
            </a>
          </div>

          <div className="rounded-[1.75rem] border border-bordeaux/12 bg-ivoire p-7">
            <p className="text-[10.5px] uppercase tracking-[0.24em] text-bordeaux">
              Réception &amp; Célébration
            </p>
            <h3 className="mt-2 font-display text-2xl text-ink">
              Salle Notre Dame du Liban
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-ink-muted">
              À la suite de la bénédiction nuptiale, retrouvons-nous pour
              célébrer Daba et Daniel à Dakar.
            </p>
            <a
              href={WEDDING_VENUE_MAPS.reception}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-bordeaux underline underline-offset-4 hover:text-encre"
            >
              <MapPin className="h-3.5 w-3.5" />
              <span>Localisation Google Maps →</span>
            </a>
          </div>

          <div className="rounded-[1.75rem] border border-champagne/45 bg-ivoire p-7">
            <div className="flex items-center gap-2 text-[10.5px] uppercase tracking-[0.24em] text-bordeaux">
              <Feather className="h-3.5 w-3.5" />
              <span>Livre d&apos;Or</span>
            </div>
            <h3 className="mt-2 font-display text-2xl text-ink">
              Laissez un mot aux mariés
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-ink-muted">
              Déposez vos vœux de bonheur et vos bénédictions pour Daba et
              Daniel dans leur livre d&apos;or.
            </p>
            <Link
              href="/livre-dor"
              className="mt-5 inline-flex items-center gap-2 text-xs font-medium text-bordeaux underline underline-offset-4 hover:text-encre"
            >
              Écrire dans le livre d&apos;or →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
