"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { CheckCircle2, Feather, Heart, Send } from "lucide-react";
import { Monogram } from "@/components/brand/Monogram";
import { LuxuryRedBackdrop } from "@/components/immersive/LuxuryRedBackdrop";
import { GoldDustCanvas } from "@/components/home/GoldDustCanvas";
import { useWeddingStore } from "@/components/providers/WeddingStoreProvider";

const EASE_EXPO = [0.16, 1, 0.3, 1] as const;

export function GuestbookExperience() {
  const { addGuestbookEntry } = useWeddingStore();

  const [authorName, setAuthorName] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!authorName.trim() || !message.trim()) {
      setError("Veuillez indiquer votre nom et votre message.");
      return;
    }

    addGuestbookEntry({
      authorName: authorName.trim(),
      relationLabel: "",
      category: "benediction",
      message: message.trim(),
    });

    setAuthorName("");
    setMessage("");
    setSubmitted(true);
  };

  return (
    <div className="on-dark relative min-h-[100svh] overflow-hidden bg-maison-nuit pb-24 pt-28 text-blanc sm:pt-36">
      <LuxuryRedBackdrop variant="nuit" />
      <GoldDustCanvas className="opacity-45" />

      <div className="shell relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE_EXPO }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="script text-4xl text-champagne-clair sm:text-5xl">
            Vos vœux de bonheur
          </p>
          <h1 className="t-1 mt-1 text-blanc">
            Le Livre <em className="italic text-champagne-clair">d&apos;Or</em>
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-blanc/75 sm:text-base">
            Laissez un mot tendre, une prière ou une bénédiction à Daba et
            Daniel. Chaque message est conservé précieusement pour les mariés.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12, duration: 0.85, ease: EASE_EXPO }}
          className="on-light relative mx-auto mt-12 max-w-2xl overflow-hidden rounded-[2.2rem] border border-champagne/55 bg-ivoire p-8 text-encre shadow-[0_36px_110px_rgba(0,0,0,0.5)] sm:p-12"
        >
          <div className="pointer-events-none absolute inset-4 rounded-[1.6rem] border border-champagne/35" />

          <div className="relative z-10">
            <div className="flex flex-col items-center text-center">
              <Monogram tone="bordeaux" size={56} />
              <div className="mt-4 flex items-center gap-2 text-xs uppercase tracking-[0.26em] text-bordeaux">
                <Feather className="h-3.5 w-3.5" />
                <span>Écrire aux mariés</span>
              </div>
            </div>

            {submitted ? (
              <div className="py-10 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-bordeaux/10 text-bordeaux">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <h2 className="t-2 mt-5 text-encre">
                  Merci pour votre souhait
                </h2>
                <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-brun">
                  Votre message a bien été enregistré dans l&apos;écrin privé de
                  Daba Diarra &amp; Daniel Dione.
                </p>
                <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="btn btn-primary text-sm"
                  >
                    <Heart className="h-4 w-4" />
                    <span>Écrire un autre mot</span>
                  </button>
                  <Link href="/" className="btn btn-ghost text-sm">
                    Retour à l&apos;accueil
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                <div>
                  <label
                    htmlFor="gb-name"
                    className="block text-xs font-medium uppercase tracking-[0.22em] text-brun"
                  >
                    Votre nom
                  </label>
                  <input
                    id="gb-name"
                    type="text"
                    required
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    placeholder="Ex. Fatou Ndiaye / Famille Sarr"
                    className="mt-2 w-full rounded-2xl border border-bordeaux/20 bg-blanc px-5 py-3.5 text-sm text-encre placeholder:text-taupe/70 transition focus:border-bordeaux focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="gb-msg"
                    className="block text-xs font-medium uppercase tracking-[0.22em] text-brun"
                  >
                    Votre message
                  </label>
                  <textarea
                    id="gb-msg"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Écrivez vos vœux, une bénédiction ou un mot d'affection pour Daba et Daniel…"
                    className="mt-2 w-full rounded-2xl border border-bordeaux/20 bg-blanc px-5 py-3.5 text-sm leading-relaxed text-encre placeholder:text-taupe/70 transition focus:border-bordeaux focus:outline-none"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs font-medium text-bordeaux">
                    {error}
                  </p>
                )}

                <div className="pt-1 text-center">
                  <button
                    type="submit"
                    className="btn btn-primary w-full text-sm sm:w-auto sm:min-w-[260px]"
                  >
                    <Send className="h-4 w-4" />
                    <span>Envoyer mon souhait</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
