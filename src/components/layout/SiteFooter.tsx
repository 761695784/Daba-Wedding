"use client";

import Link from "next/link";
import { Monogram } from "@/components/brand/Monogram";
import { useWeddingStore } from "@/components/providers/WeddingStoreProvider";

export function SiteFooter() {
  const { data } = useWeddingStore();
  const { settings, couple } = data;

  return (
    <footer className="relative bg-maison-nuit text-blanc">
      <div className="weft-rule opacity-50" />
      <div className="shell py-16 lg:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-4">
              <Monogram tone="brass" size={62} />
              <div>
                <p className="script text-3xl text-champagne-clair">
                  Daba &amp; Daniel
                </p>
                <p className="font-display text-2xl font-normal text-blanc">
                  {couple.brideFullName} &amp; {couple.groomFullName}
                </p>
              </div>
            </div>

            <p className="mt-6 max-w-md text-sm leading-relaxed text-blanc/70">
              {settings.tagline}
            </p>

            <p className="mt-5 text-xs uppercase tracking-[0.22em] text-champagne-clair/85">
              {settings.weddingDateDisplay} · {settings.locationShort}
            </p>
          </div>

          <div className="lg:col-span-3">
            <p className="text-xs uppercase tracking-[0.22em] text-champagne-clair">
              Les Chapitres
            </p>
            <ul className="mt-5 space-y-3 text-sm text-blanc/75">
              {data.chapters
                .filter((c) => c.status !== "draft")
                .map((ch) => (
                  <li key={ch.id}>
                    <Link
                      href={`/chapitres/${ch.slug}`}
                      className="transition hover:text-champagne-clair"
                    >
                      <span className="mr-2 text-xs text-champagne-clair/65">
                        {ch.romanNumeral}.
                      </span>
                      {ch.title}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <p className="text-xs uppercase tracking-[0.22em] text-champagne-clair">
              L&apos;Expérience
            </p>
            <div className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 text-sm text-blanc/75">
              <Link href="/invitation" className="hover:text-champagne-clair">
                Invitation 3D
              </Link>
              <Link href="/histoire" className="hover:text-champagne-clair">
                Histoire &amp; Regards
              </Link>
              <Link href="/galeries" className="hover:text-champagne-clair">
                Galeries photo
              </Link>
              <Link href="/films" className="hover:text-champagne-clair">
                Salle de cinéma
              </Link>
              <Link href="/programme" className="hover:text-champagne-clair">
                Programme Dakar
              </Link>
              <Link href="/rsvp" className="hover:text-champagne-clair">
                Confirmer (RSVP)
              </Link>
              <Link href="/livre-dor" className="hover:text-champagne-clair">
                Livre d&apos;or
              </Link>
              <Link
                href="/souvenirs-invites"
                className="hover:text-champagne-clair"
              >
                Souvenirs invités
              </Link>
              <Link
                href="/remerciements"
                className="hover:text-champagne-clair"
              >
                Remerciements
              </Link>
              <Link
                href="/lettres-avenir"
                className="hover:text-champagne-clair"
              >
                Lettres d&apos;avenir
              </Link>
              <Link
                href="/admin"
                className="text-champagne-clair hover:text-blanc"
              >
                Atelier Admin →
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-blanc/12 pt-8 text-xs text-blanc/55 sm:flex-row sm:items-center">
          <p>
            Version créative de démonstration — visuels éditoriaux temporaires
            (modèles fictifs), prêt pour vos vraies photographies.
          </p>

          {settings.showStudioSignature && (
            <p className="shrink-0 font-display text-sm italic text-blanc/80">
              {settings.studioSignatureText}{" "}
              <a
                href={settings.studioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="not-italic font-sans text-xs uppercase tracking-[0.18em] text-champagne-clair underline decoration-champagne/40 underline-offset-4 transition hover:text-blanc"
              >
                {settings.studioName}
              </a>
              .
            </p>
          )}
        </div>
      </div>
    </footer>
  );
}
