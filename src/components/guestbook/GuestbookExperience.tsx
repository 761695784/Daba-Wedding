"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  Feather,
  ImagePlus,
  Mic,
  Send,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useWeddingStore } from "@/components/providers/WeddingStoreProvider";
import type { GuestbookEntry } from "@/types/wedding";

const CATEGORY_LABELS: Record<GuestbookEntry["category"], string> = {
  benediction: "Bénédiction",
  felicitations: "Félicitations",
  souvenir: "Souvenir partagé",
  message: "Message d'amitié",
};

export function GuestbookExperience() {
  const { data, addGuestbookEntry } = useWeddingStore();
  const approvedEntries = data.guestbook.filter(
    (g) => g.moderationStatus === "approved"
  );

  const [authorName, setAuthorName] = useState("");
  const [relationLabel, setRelationLabel] = useState("");
  const [category, setCategory] =
    useState<GuestbookEntry["category"]>("benediction");
  const [message, setMessage] = useState("");
  const [photoPreview, setPhotoPreview] = useState<string | undefined>(undefined);
  const [includeAudioNote, setIncludeAudioNote] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handlePhotoSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Veuillez choisir un fichier image (JPG, PNG, WebP).");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError("L'image ne doit pas dépasser 5 Mo.");
      return;
    }
    setError(null);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setPhotoPreview(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!authorName.trim() || !message.trim()) {
      setError("Veuillez indiquer votre signature et votre message.");
      return;
    }

    addGuestbookEntry({
      authorName: authorName.trim(),
      relationLabel: relationLabel.trim() || "Proche des mariés",
      category,
      message: message.trim(),
      photoUrl: photoPreview,
      hasAudioNote: includeAudioNote,
    });

    setAuthorName("");
    setRelationLabel("");
    setMessage("");
    setPhotoPreview(undefined);
    setIncludeAudioNote(false);
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-paper-grain pb-24 pt-28 sm:pt-36">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="max-w-3xl border-b border-ink/12 pb-10">
          <p className="font-mono text-[10.5px] uppercase tracking-[0.34em] text-brass-deep">
            Correspondances &amp; Bénédictions
          </p>
          <h1 className="mt-4 font-display text-5xl font-light text-ink sm:text-7xl">
            Le Livre d&apos;Or
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
            Déposez une carte de félicitations, une bénédiction, un souvenir
            marquant ou une photographie pour que Daba et Daniel puissent vous
            relire dans cinq, dix ou trente ans. Chaque message est validé dans
            l&apos;administration avant d&apos;être publié.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left: Write a Keepsake Card */}
          <div className="lg:col-span-5">
            <div className="border border-ink/12 bg-paper p-7 sm:p-9">
              <div className="flex items-center gap-2.5 font-mono text-[10.5px] uppercase tracking-[0.26em] text-brass-deep">
                <Feather className="h-4 w-4" />
                <span>Écrire une carte aux mariés</span>
              </div>

              {submitted ? (
                <div className="mt-6 border border-sage/35 bg-sage/8 p-6">
                  <CheckCircle2 className="h-6 w-6 text-sage" />
                  <h2 className="mt-3 font-display text-2xl text-ink">
                    Votre lettre a été transmise
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                    Pour préserver la sérénité du livre d&apos;or, votre
                    message est en attente de modération. Vous pouvez le valider
                    dès maintenant dans{" "}
                    <Link
                      href="/admin"
                      className="font-medium text-ink underline underline-offset-2"
                    >
                      l&apos;atelier d&apos;administration
                    </Link>{" "}
                    pour le voir apparaître ici.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-5 border border-ink/20 px-4 py-2 font-mono text-[10.5px] uppercase tracking-[0.2em] text-ink hover:border-brass"
                  >
                    Écrire un autre message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                  <div>
                    <label
                      htmlFor="gb-cat"
                      className="block font-mono text-[10px] uppercase tracking-[0.24em] text-ink-muted"
                    >
                      Nature du mot
                    </label>
                    <div className="mt-2 grid grid-cols-2 gap-2">
                      {(
                        Object.keys(CATEGORY_LABELS) as GuestbookEntry["category"][]
                      ).map((cat) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setCategory(cat)}
                          className={`border px-3 py-2 text-xs transition ${
                            category === cat
                              ? "border-indigo-night bg-indigo-night text-paper"
                              : "border-ink/15 text-ink-muted hover:border-brass"
                          }`}
                        >
                          {CATEGORY_LABELS[cat]}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="gb-name"
                      className="block font-mono text-[10px] uppercase tracking-[0.24em] text-ink-muted"
                    >
                      Votre signature *
                    </label>
                    <input
                      id="gb-name"
                      type="text"
                      required
                      value={authorName}
                      onChange={(e) => setAuthorName(e.target.value)}
                      placeholder="Ex. Tante Awa / Famille Sarr"
                      className="mt-1.5 w-full border border-ink/20 bg-paper px-4 py-3 text-sm text-ink focus:border-brass focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="gb-rel"
                      className="block font-mono text-[10px] uppercase tracking-[0.24em] text-ink-muted"
                    >
                      Votre lien avec le couple
                    </label>
                    <input
                      id="gb-rel"
                      type="text"
                      value={relationLabel}
                      onChange={(e) => setRelationLabel(e.target.value)}
                      placeholder="Ex. Famille, Ami d'enfance, Collègue..."
                      className="mt-1.5 w-full border border-ink/20 bg-paper px-4 py-3 text-sm text-ink focus:border-brass focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="gb-msg"
                      className="block font-mono text-[10px] uppercase tracking-[0.24em] text-ink-muted"
                    >
                      Votre message *
                    </label>
                    <textarea
                      id="gb-msg"
                      rows={5}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Partagez une bénédiction, un souhait ou un souvenir..."
                      className="mt-1.5 w-full border border-ink/20 bg-paper px-4 py-3 text-sm leading-relaxed text-ink focus:border-brass focus:outline-none"
                    />
                  </div>

                  {/* Optional photo + audio dedication */}
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <label className="flex cursor-pointer items-center gap-2 border border-dashed border-ink/25 px-3.5 py-2.5 text-xs text-ink-muted transition hover:border-brass hover:text-ink">
                      <ImagePlus className="h-4 w-4 text-brass-deep" />
                      <span>
                        {photoPreview ? "Photo jointe ✓" : "Joindre une photo"}
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handlePhotoSelect}
                        className="sr-only"
                      />
                    </label>

                    <button
                      type="button"
                      onClick={() => setIncludeAudioNote((v) => !v)}
                      className={`flex items-center gap-2 border px-3.5 py-2.5 text-xs transition ${
                        includeAudioNote
                          ? "border-brass bg-stone text-ink"
                          : "border-ink/20 text-ink-muted hover:border-brass"
                      }`}
                    >
                      <Mic className="h-4 w-4 text-brass-deep" />
                      <span>
                        {includeAudioNote
                          ? "Emplacement vocal joint ✓"
                          : "Dédicace vocale (démo)"}
                      </span>
                    </button>
                  </div>

                  {error && (
                    <p role="alert" className="text-xs text-garnet">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2.5 bg-indigo-night px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.22em] text-paper transition hover:bg-brass-deep"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>Envoyer pour validation</span>
                  </button>

                  <p className="flex items-center gap-2 text-[11px] text-ink-muted">
                    <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-brass-deep" />
                    <span>Modération activée avant toute publication.</span>
                  </p>
                </form>
              )}
            </div>
          </div>

          {/* Right: Archival Correspondence Cards */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {approvedEntries.map((entry) => (
                <article
                  key={entry.id}
                  className={`flex flex-col justify-between border p-7 ${
                    entry.featured
                      ? "border-brass/50 bg-woven-indigo text-paper md:col-span-2"
                      : "border-ink/12 bg-paper text-ink"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-mono text-[10px] uppercase tracking-[0.26em] ${
                          entry.featured ? "text-brass-glow" : "text-brass-deep"
                        }`}
                      >
                        {CATEGORY_LABELS[entry.category]}
                      </span>
                      {entry.isDemoRecord && (
                        <span
                          className={`border px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.18em] ${
                            entry.featured
                              ? "border-paper/20 text-paper/65"
                              : "border-ink/15 text-ink-muted"
                          }`}
                        >
                          Carte témoin (démo)
                        </span>
                      )}
                    </div>

                    {entry.photoUrl && (
                      <div className="relative mt-5 aspect-[16/10] w-full overflow-hidden border border-ink/10">
                        <Image
                          src={entry.photoUrl}
                          alt={`Souvenir joint par ${entry.authorName}`}
                          fill
                          sizes="(min-width: 1024px) 32vw, 100vw"
                          className="object-cover"
                        />
                      </div>
                    )}

                    <p
                      className={`mt-5 font-display text-2xl italic leading-relaxed ${
                        entry.featured ? "text-paper" : "text-ink"
                      }`}
                    >
                      « {entry.message} »
                    </p>
                  </div>

                  <div
                    className={`mt-7 flex items-end justify-between border-t pt-4 ${
                      entry.featured ? "border-paper/15" : "border-ink/10"
                    }`}
                  >
                    <div>
                      <p className="font-display text-xl font-medium">
                        {entry.authorName}
                      </p>
                      <p
                        className={`text-xs ${
                          entry.featured ? "text-paper/65" : "text-ink-muted"
                        }`}
                      >
                        {entry.relationLabel}
                      </p>
                    </div>
                    {entry.hasAudioNote && (
                      <span
                        className={`inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] ${
                          entry.featured ? "text-brass-glow" : "text-brass-deep"
                        }`}
                      >
                        <Sparkles className="h-3.5 w-3.5" />
                        Audio prêt
                      </span>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
