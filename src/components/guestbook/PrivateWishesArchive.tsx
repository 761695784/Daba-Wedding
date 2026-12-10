"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Feather, Heart, Search, Trash2 } from "lucide-react";
import { Monogram } from "@/components/brand/Monogram";
import { LuxuryRedBackdrop } from "@/components/immersive/LuxuryRedBackdrop";
import { useWeddingStore } from "@/components/providers/WeddingStoreProvider";

function formatWishDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat("fr-FR", {
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(iso));
  } catch {
    return "";
  }
}

export function PrivateWishesArchive() {
  const { data, isHydrated, deleteGuestbookEntry } = useWeddingStore();
  const [query, setQuery] = useState("");
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const wishes = [...data.guestbook].sort(
    (a, b) =>
      new Date(b.createdAtISO).getTime() - new Date(a.createdAtISO).getTime()
  );

  const filtered = query.trim()
    ? wishes.filter((w) => {
        const q = query.trim().toLowerCase();
        return (
          w.authorName.toLowerCase().includes(q) ||
          w.message.toLowerCase().includes(q)
        );
      })
    : wishes;

  return (
    <div className="on-dark relative min-h-[100svh] overflow-hidden bg-maison-nuit pb-24 pt-28 text-blanc sm:pt-36">
      <LuxuryRedBackdrop variant="nuit" />

      <div className="shell relative z-10">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-blanc/15 pb-8">
          <div className="flex items-center gap-4">
            <Monogram tone="brass" size={52} />
            <div>
              <p className="text-[11px] uppercase tracking-[0.26em] text-champagne-clair">
                Espace Privé · Daba &amp; Daniel
              </p>
              <h1 className="t-2 mt-1 text-blanc">
                Les Souhaits du Livre d&apos;Or
              </h1>
            </div>
          </div>

          <Link href="/" className="btn btn-ghost text-xs sm:text-sm">
            <ArrowLeft className="h-4 w-4" />
            <span>Retour au site</span>
          </Link>
        </div>

        {/* Search Filter */}
        <div className="mt-8 flex flex-col items-stretch justify-between gap-4 sm:flex-row sm:items-center">
          <div className="relative w-full max-w-md">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-champagne-clair/75" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Rechercher par nom ou mot-clé…"
              className="w-full rounded-full border border-champagne-clair/30 bg-bordeaux-nuit/65 py-3 pl-11 pr-5 text-sm text-blanc placeholder:text-blanc/45 backdrop-blur-sm focus:border-champagne-clair focus:outline-none"
            />
          </div>

          <Link href="/livre-dor" className="btn btn-primary text-xs sm:text-sm">
            <Feather className="h-4 w-4" />
            <span>Ouvrir le formulaire</span>
          </Link>
        </div>

        {/* Wishes Collection */}
        {!isHydrated ? (
          <div className="mt-14 text-center text-sm text-blanc/65">
            Chargement de vos souvenirs…
          </div>
        ) : filtered.length === 0 ? (
          <div className="on-light mx-auto mt-14 max-w-xl rounded-[2rem] border border-champagne/45 bg-ivoire p-10 text-center text-encre shadow-2xl sm:p-14">
            <Heart className="mx-auto h-8 w-8 text-bordeaux" strokeWidth={1.4} />
            <h2 className="t-2 mt-4 text-encre">
              {wishes.length === 0
                ? "Aucun souhait reçu pour le moment"
                : "Aucun souhait ne correspond à votre recherche"}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-brun">
              {wishes.length === 0
                ? "Dès qu'un invité déposera son message dans le Livre d'Or, il apparaîtra précieusement ici pour Daba et Daniel."
                : "Essayez un autre nom ou effacez le filtre."}
            </p>
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((wish) => {
              const dateLabel = formatWishDate(wish.createdAtISO);
              const confirming = confirmDeleteId === wish.id;
              return (
                <article
                  key={wish.id}
                  className="on-light relative flex flex-col justify-between overflow-hidden rounded-[2rem] border border-champagne/50 bg-ivoire p-7 text-encre shadow-[0_24px_65px_rgba(0,0,0,0.42)]"
                >
                  <div className="pointer-events-none absolute inset-3 rounded-[1.5rem] border border-champagne/25" />

                  <div className="relative z-10">
                    <p className="font-display text-2xl italic leading-relaxed text-encre">
                      « {wish.message} »
                    </p>
                  </div>

                  <div className="relative z-10 mt-7 flex items-end justify-between gap-3 border-t border-bordeaux/12 pt-4">
                    <div>
                      <p className="script text-3xl leading-none text-bordeaux">
                        {wish.authorName}
                      </p>
                      {dateLabel && (
                        <p className="mt-1.5 text-[11px] text-taupe">
                          {dateLabel}
                        </p>
                      )}
                    </div>

                    {confirming ? (
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            deleteGuestbookEntry(wish.id);
                            setConfirmDeleteId(null);
                          }}
                          className="rounded-full bg-bordeaux px-3 py-1 text-[11px] font-medium text-blanc hover:bg-[#6a101d]"
                        >
                          Supprimer
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="rounded-full border border-bordeaux/25 px-2.5 py-1 text-[11px] text-brun"
                        >
                          Annuler
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(wish.id)}
                        aria-label={`Supprimer le souhait de ${wish.authorName}`}
                        className="flex h-8 w-8 items-center justify-center rounded-full text-taupe transition hover:bg-bordeaux/10 hover:text-bordeaux"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
