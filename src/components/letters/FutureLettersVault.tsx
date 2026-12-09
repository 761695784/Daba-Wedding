"use client";

import Link from "next/link";
import { CalendarClock, Lock, ShieldAlert } from "lucide-react";
import { WaxSealEmblem } from "@/components/brand/Monogram";
import { useWeddingStore } from "@/components/providers/WeddingStoreProvider";

export function FutureLettersVault() {
  const { data } = useWeddingStore();

  return (
    <div className="min-h-screen bg-woven-indigo pb-24 pt-28 text-paper sm:pt-36">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="text-center">
          <p className="font-mono text-[10.5px] uppercase tracking-[0.34em] text-brass-glow">
            Coffret intime · Réservé au couple
          </p>
          <h1 className="mt-4 font-display text-5xl font-light text-paper sm:text-7xl">
            Lettres pour l&apos;Avenir
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-paper/72 sm:text-base">
            Un sanctuaire privé où Daba et Daniel peuvent déposer des lettres,
            des promesses et des vœux destinés à leur premier, cinquième et
            dixième anniversaire de mariage.
          </p>
        </div>

        {/* Security Architecture Transparency Notice */}
        <div className="mt-10 flex items-start gap-3 border border-brass/40 bg-indigo-velvet/80 p-5 text-xs leading-relaxed text-paper/75">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-brass-glow" />
          <p>
            <strong className="font-medium text-paper">
              Contrôle temporel côté serveur :
            </strong>{" "}
            aucune lettre scellée ne repose sur un simple verrou JavaScript.
            Dans le schéma PostgreSQL/Supabase fourni (
            <code className="text-brass-glow">src/lib/supabase/schema.sql</code>
            ), la politique RLS autorise la lecture uniquement si la session
            authentifiée appartient au couple <em>et</em> que{" "}
            <code className="text-brass-glow">now() &gt;= unlock_at</code> sur
            le serveur.
          </p>
        </div>

        {/* Sealed Envelopes */}
        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3">
          {data.privateLetters.map((letter) => {
            const unlockDate = new Date(letter.unlockDateISO).toLocaleDateString(
              "fr-FR",
              {
                day: "numeric",
                month: "long",
                year: "numeric",
                timeZone: "Africa/Dakar",
              }
            );

            return (
              <article
                key={letter.id}
                className="flex flex-col justify-between border border-brass/35 bg-indigo-velvet/70 p-7 text-center"
              >
                <div>
                  <div className="flex justify-center">
                    <WaxSealEmblem size={68} />
                  </div>
                  <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.26em] text-brass-glow">
                    {letter.milestoneLabel}
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-light text-paper">
                    {letter.title}
                  </h2>
                  <p className="mt-4 text-xs leading-relaxed text-paper/68">
                    {letter.sealedExcerpt}
                  </p>
                </div>

                <div className="mt-7 border-t border-paper/12 pt-5">
                  <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-brass-glow">
                    <CalendarClock className="h-3.5 w-3.5" />
                    <span>Ouverture : {unlockDate}</span>
                  </div>
                  <div className="mt-3 flex items-center justify-center gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.2em] text-paper/50">
                    <Lock className="h-3 w-3" />
                    <span>Scellée côté serveur</span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-14 text-center">
          <Link
            href="/remerciements"
            className="font-mono text-[11px] uppercase tracking-[0.24em] text-brass-glow underline underline-offset-4 hover:text-paper"
          >
            ← Retour aux remerciements
          </Link>
        </div>
      </div>
    </div>
  );
}
