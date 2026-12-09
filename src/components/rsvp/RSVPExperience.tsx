"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Info, Lock, Send } from "lucide-react";
import { Monogram } from "@/components/brand/Monogram";
import { useWeddingStore } from "@/components/providers/WeddingStoreProvider";

export function RSVPExperience() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token") ?? undefined;
  const { data, submitRSVP, visitorName } = useWeddingStore();

  const invitation = token
    ? data.invitations.find((inv) => inv.token === token)
    : undefined;

  const availableChapters = invitation
    ? data.chapters.filter((c) =>
        invitation.invitedCeremonySlugs.includes(c.slug)
      )
    : data.chapters.filter((c) => c.status !== "draft");

  const maxAllowedCompanions = invitation ? invitation.maxCompanions : 2;

  const [guestName, setGuestName] = useState(
    invitation
      ? invitation.guestName.replace(" (Démo)", "")
      : visitorName.trim()
  );
  const [contact, setContact] = useState("");
  const [attending, setAttending] = useState<"yes" | "no">("yes");
  const [selectedCeremonies, setSelectedCeremonies] = useState<string[]>(
    availableChapters.map((c) => c.slug)
  );
  const [companionsCount, setCompanionsCount] = useState(0);
  const [companionsNames, setCompanionsNames] = useState("");
  const [note, setNote] = useState("");
  const [messageToCouple, setMessageToCouple] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const toggleCeremony = (slug: string) => {
    setSelectedCeremonies((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!guestName.trim()) {
      setError("Veuillez indiquer votre nom complet.");
      return;
    }
    if (!contact.trim()) {
      setError("Veuillez renseigner un numéro WhatsApp ou une adresse e-mail.");
      return;
    }
    if (attending === "yes" && selectedCeremonies.length === 0) {
      setError("Veuillez sélectionner au moins une cérémonie.");
      return;
    }

    const res = submitRSVP({
      invitationToken: invitation?.token,
      guestName: guestName.trim(),
      emailOrPhone: contact.trim(),
      attending,
      ceremonySlugs: attending === "yes" ? selectedCeremonies : [],
      companionsCount: attending === "yes" ? companionsCount : 0,
      companionsNames: companionsNames.trim() || undefined,
      dietaryOrNote: note.trim() || undefined,
      messageToCouple: messageToCouple.trim() || undefined,
    });

    if (!res.ok) {
      setError(res.error ?? "Impossible d'enregistrer cette réponse.");
      return;
    }

    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-paper-grain pb-24 pt-28 sm:pt-36">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        {/* Header */}
        <div className="text-center">
          <div className="flex justify-center">
            <Monogram tone="dark" size={64} />
          </div>
          <p className="mt-5 font-mono text-[10.5px] uppercase tracking-[0.32em] text-brass-deep">
            Réponse souhaitée · {data.settings.weddingDateDisplay}
          </p>
          <h1 className="mt-3 font-display text-4xl font-light text-ink sm:text-6xl">
            Confirmation de présence
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-ink-muted">
            {invitation
              ? `${invitation.salutation} votre réponse est rattachée à votre invitation personnelle (${invitation.familyGroup}).`
              : "Faites-nous part de votre présence aux célébrations de Daba Diarra et Daniel Dione à Parcelles Assainies, Dakar."}
          </p>
        </div>

        {/* Simulation Honesty Notice */}
        <div className="mt-8 flex items-start gap-3 border border-brass/35 bg-stone/65 p-4 text-xs leading-relaxed text-ink-muted">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-brass-deep" />
          <p>
            <strong className="font-medium text-ink">
              Mode démonstration local :
            </strong>{" "}
            votre confirmation est enregistrée dans la session de votre
            navigateur et consultable immédiatement dans{" "}
            <Link href="/admin" className="underline underline-offset-2">
              l&apos;atelier d&apos;administration
            </Link>
            . Ne saisissez pas de données personnelles sensibles tant que
            Supabase n&apos;est pas connecté.
          </p>
        </div>

        {/* Main Card */}
        <div className="mt-8 border border-ink/12 bg-paper p-7 sm:p-12">
          {submitted ? (
            <div className="py-8 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center border border-sage/35 bg-sage/10 text-sage">
                <CheckCircle2 className="h-7 w-7" strokeWidth={1.5} />
              </div>
              <h2 className="mt-6 font-display text-3xl font-light text-ink">
                {attending === "yes"
                  ? "Votre présence est enregistrée avec joie"
                  : "Merci de nous avoir prévenus"}
              </h2>
              <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ink-muted">
                {attending === "yes"
                  ? `Merci ${guestName}. Daba et Daniel se réjouissent de célébrer cette étape avec vous à Dakar.`
                  : `Merci ${guestName} pour votre attention. Vous pouvez néanmoins laisser un mot de bénédiction dans le Livre d'Or.`}
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Link
                  href="/livre-dor"
                  className="bg-indigo-night px-6 py-3 font-mono text-[11px] uppercase tracking-[0.22em] text-paper transition hover:bg-brass-deep"
                >
                  Signer le Livre d&apos;Or
                </Link>
                <Link
                  href="/programme"
                  className="border border-ink/20 px-6 py-3 font-mono text-[11px] uppercase tracking-[0.22em] text-ink transition hover:border-brass hover:text-brass-deep"
                >
                  Consulter le programme
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8" noValidate>
              {/* Attendance Toggle */}
              <div>
                <label className="block font-mono text-[10.5px] uppercase tracking-[0.26em] text-brass-deep">
                  Votre réponse
                </label>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {[
                    {
                      value: "yes" as const,
                      title: "Oui, je serai présent(e)",
                      sub: "Je confirme ma venue aux célébrations",
                    },
                    {
                      value: "no" as const,
                      title: "Je ne pourrai pas venir",
                      sub: "Je vous envoie mes pensées et bénédictions",
                    },
                  ].map((opt) => {
                    const active = attending === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setAttending(opt.value)}
                        className={`border p-4 text-left transition ${
                          active
                            ? "border-indigo-night bg-indigo-night text-paper"
                            : "border-ink/15 bg-paper text-ink hover:border-brass"
                        }`}
                      >
                        <span className="block font-display text-xl">
                          {opt.title}
                        </span>
                        <span
                          className={`mt-1 block text-xs ${
                            active ? "text-paper/75" : "text-ink-muted"
                          }`}
                        >
                          {opt.sub}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Identity & Contact */}
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="rsvp-name"
                    className="block font-mono text-[10.5px] uppercase tracking-[0.24em] text-ink-muted"
                  >
                    Nom &amp; Prénom *
                  </label>
                  <input
                    id="rsvp-name"
                    type="text"
                    required
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="Ex. Aminata Ndiaye"
                    className="mt-2 w-full border border-ink/20 bg-paper px-4 py-3 text-sm text-ink placeholder:text-ink-muted/50 focus:border-brass focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="rsvp-contact"
                    className="block font-mono text-[10.5px] uppercase tracking-[0.24em] text-ink-muted"
                  >
                    WhatsApp ou E-mail *
                  </label>
                  <input
                    id="rsvp-contact"
                    type="text"
                    required
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="Ex. +221 77 ... ou e-mail"
                    className="mt-2 w-full border border-ink/20 bg-paper px-4 py-3 text-sm text-ink placeholder:text-ink-muted/50 focus:border-brass focus:outline-none"
                  />
                </div>
              </div>

              {/* Ceremonies Selection */}
              {attending === "yes" && (
                <>
                  <div>
                    <span className="block font-mono text-[10.5px] uppercase tracking-[0.24em] text-ink-muted">
                      Cérémonies auxquelles vous participerez *
                    </span>
                    <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {availableChapters.map((ch) => {
                        const checked = selectedCeremonies.includes(ch.slug);
                        return (
                          <label
                            key={ch.id}
                            className={`flex cursor-pointer items-start gap-3 border p-3.5 transition ${
                              checked
                                ? "border-brass bg-stone/70"
                                : "border-ink/12 hover:border-ink/30"
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleCeremony(ch.slug)}
                              className="mt-1 accent-indigo-night"
                            />
                            <span>
                              <span className="block font-display text-lg text-ink">
                                {ch.romanNumeral}. {ch.title}
                              </span>
                              <span className="block text-xs text-ink-muted">
                                {ch.dateLabel}
                              </span>
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  {/* Companions */}
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="rsvp-companions-count"
                        className="block font-mono text-[10.5px] uppercase tracking-[0.24em] text-ink-muted"
                      >
                        Accompagnants (max. {maxAllowedCompanions})
                      </label>
                      <select
                        id="rsvp-companions-count"
                        value={companionsCount}
                        onChange={(e) =>
                          setCompanionsCount(Number(e.target.value))
                        }
                        className="mt-2 w-full border border-ink/20 bg-paper px-4 py-3 text-sm text-ink focus:border-brass focus:outline-none"
                      >
                        {Array.from(
                          { length: maxAllowedCompanions + 1 },
                          (_, i) => i
                        ).map((n) => (
                          <option key={n} value={n}>
                            {n === 0
                              ? "Je viens seul(e)"
                              : `+ ${n} accompagnant${n > 1 ? "s" : ""}`}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="rsvp-companions-names"
                        className="block font-mono text-[10.5px] uppercase tracking-[0.24em] text-ink-muted"
                      >
                        Noms des accompagnants (facultatif)
                      </label>
                      <input
                        id="rsvp-companions-names"
                        type="text"
                        value={companionsNames}
                        onChange={(e) => setCompanionsNames(e.target.value)}
                        disabled={companionsCount === 0}
                        placeholder="Prénoms et noms"
                        className="mt-2 w-full border border-ink/20 bg-paper px-4 py-3 text-sm text-ink placeholder:text-ink-muted/50 focus:border-brass focus:outline-none disabled:bg-stone/50 disabled:opacity-60"
                      />
                    </div>
                  </div>

                  {/* Practical note */}
                  <div>
                    <label
                      htmlFor="rsvp-note"
                      className="block font-mono text-[10.5px] uppercase tracking-[0.24em] text-ink-muted"
                    >
                      Information particulière (allergie, accessibilité, arrivée…)
                    </label>
                    <input
                      id="rsvp-note"
                      type="text"
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="Facultatif"
                      className="mt-2 w-full border border-ink/20 bg-paper px-4 py-3 text-sm text-ink placeholder:text-ink-muted/50 focus:border-brass focus:outline-none"
                    />
                  </div>
                </>
              )}

              {/* Message to Couple */}
              <div>
                <label
                  htmlFor="rsvp-message"
                  className="block font-mono text-[10.5px] uppercase tracking-[0.24em] text-ink-muted"
                >
                  Un mot personnel pour Daba &amp; Daniel (privé)
                </label>
                <textarea
                  id="rsvp-message"
                  rows={3}
                  value={messageToCouple}
                  onChange={(e) => setMessageToCouple(e.target.value)}
                  placeholder="Votre message ne sera visible que par les mariés et l'administration."
                  className="mt-2 w-full border border-ink/20 bg-paper px-4 py-3 text-sm text-ink placeholder:text-ink-muted/50 focus:border-brass focus:outline-none"
                />
              </div>

              {error && (
                <p
                  role="alert"
                  className="border border-garnet/40 bg-garnet/8 px-4 py-3 text-xs text-garnet"
                >
                  {error}
                </p>
              )}

              <div className="flex flex-col items-start justify-between gap-4 border-t border-ink/10 pt-6 sm:flex-row sm:items-center">
                <p className="inline-flex items-center gap-2 text-xs text-ink-muted">
                  <Lock className="h-3.5 w-3.5 text-brass-deep" />
                  <span>Vos coordonnées ne sont jamais rendues publiques.</span>
                </p>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2.5 bg-indigo-night px-7 py-3.5 font-mono text-[11px] uppercase tracking-[0.22em] text-paper transition hover:bg-brass-deep"
                >
                  <Send className="h-3.5 w-3.5" strokeWidth={1.6} />
                  <span>Enregistrer ma confirmation</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
