"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Film, Heart, Lock } from "lucide-react";
import { Monogram } from "@/components/brand/Monogram";
import { DemoWatermarkTag } from "@/components/shared/DemoWatermarkTag";
import { useWeddingStore } from "@/components/providers/WeddingStoreProvider";

export function ThankYouExperience() {
  const { data } = useWeddingStore();

  return (
    <div className="min-h-screen bg-paper-grain pb-24 pt-28 sm:pt-36">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="text-center">
          <div className="flex justify-center">
            <Monogram tone="dark" size={76} />
          </div>
          <p className="mt-5 font-mono text-[10.5px] uppercase tracking-[0.34em] text-brass-deep">
            Épilogue &amp; Gratitude
          </p>
          <h1 className="mt-3 font-display text-5xl font-light text-ink sm:text-7xl">
            Nos Remerciements
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
            Après les célébrations du 16 janvier 2027, cet espace deviendra le
            mot final de Daba et Daniel à leurs parents, leurs deux familles,
            leurs témoins et tous ceux qui auront accompagné leur union.
          </p>
        </div>

        {/* Final Editorial Portrait Plate */}
        <div className="relative mt-12 aspect-[16/9] w-full overflow-hidden border border-ink/12 bg-stone">
          <Image
            src="/images/demo/couple-dance.jpg"
            alt="Photographie éditoriale temporaire de clôture"
            fill
            priority
            sizes="(min-width: 1024px) 1024px, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-indigo-night/70 via-transparent to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-end justify-between gap-3">
            <p className="font-display text-2xl italic text-paper sm:text-3xl">
              Merci d&apos;avoir été une lumière sur notre chemin.
            </p>
            <DemoWatermarkTag label="Visuel temporaire" />
          </div>
        </div>

        {/* Dedicated Tribute Sections */}
        <div className="mt-14 space-y-6">
          {data.thankYouMessages.map((sec, i) => (
            <article
              key={sec.id}
              className="border border-ink/12 bg-paper p-7 sm:p-10"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.28em] text-brass-deep">
                  0{i + 1} · {sec.recipientGroup}
                </p>
                {sec.isPlaceholder && (
                  <span className="border border-ink/12 bg-stone/65 px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.18em] text-ink-muted">
                    Emplacement prêt pour après le mariage
                  </span>
                )}
              </div>
              <h2 className="mt-3 font-display text-3xl font-light text-ink">
                {sec.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-[15px]">
                {sec.message}
              </p>
            </article>
          ))}
        </div>

        {/* Video Thank You Slot + Bridge to Future Letters */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="border border-ink/12 bg-woven-indigo p-7 text-paper">
            <Film className="h-5 w-5 text-brass-glow" strokeWidth={1.5} />
            <h3 className="mt-4 font-display text-2xl font-light">
              Vidéo de remerciement du couple
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-paper/70">
              Emplacement réservé au message vidéo personnel enregistré par Daba
              et Daniel au retour de leur mariage.
            </p>
            <Link
              href="/films"
              className="mt-5 inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.22em] text-brass-glow hover:text-paper"
            >
              <span>Voir la salle de cinéma</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="border border-brass/40 bg-paper p-7 text-ink">
            <Lock className="h-5 w-5 text-brass-deep" strokeWidth={1.5} />
            <h3 className="mt-4 font-display text-2xl font-light">
              Lettres pour l&apos;avenir
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-ink-muted">
              Découvrez le coffret scellé des promesses que les amoureux
              s&apos;adressent pour leurs 1er, 5e et 10e anniversaires.
            </p>
            <Link
              href="/lettres-avenir"
              className="mt-5 inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.22em] text-ink underline underline-offset-4 hover:text-brass-deep"
            >
              <span>Ouvrir le coffret temporel</span>
              <Heart className="h-3.5 w-3.5 text-brass-deep" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
