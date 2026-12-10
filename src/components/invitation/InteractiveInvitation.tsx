"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import {
  ArrowRight,
  ExternalLink,
  Images,
  MapPin,
  RotateCcw,
} from "lucide-react";
import { Monogram } from "@/components/brand/Monogram";
import { GoldDustCanvas } from "@/components/home/GoldDustCanvas";
import { FullscreenEmbossedEnvelope } from "@/components/immersive/FullscreenEmbossedEnvelope";
import { useWeddingStore } from "@/components/providers/WeddingStoreProvider";
import { WEDDING_VENUE_MAPS } from "@/lib/data/demo-data";

interface InteractiveInvitationProps {
  token?: string;
}

export function InteractiveInvitation({ token }: InteractiveInvitationProps) {
  const { data, startSoundOnInteraction, visitorName } = useWeddingStore();
  const [envelopeClosed, setEnvelopeClosed] = useState(true);

  const invitation = token
    ? data.invitations.find((inv) => inv.token === token)
    : undefined;

  const displayRecipient = invitation
    ? invitation.guestName
    : visitorName.trim() || "Nos chers invités";

  const displaySalutation = invitation
    ? invitation.salutation
    : visitorName.trim()
      ? `Cher(e) ${visitorName.trim()},`
      : "Vous êtes conviés";

  const invitedChapters = invitation
    ? data.chapters.filter((ch) =>
        invitation.invitedCeremonySlugs.includes(ch.slug)
      )
    : data.chapters.filter((ch) => ch.status !== "draft");

  return (
    <div className="on-dark relative min-h-[100svh] overflow-hidden bg-maison-nuit px-5 pb-24 pt-28 text-blanc sm:px-8 lg:px-12 lg:pt-32">
      {/* Fullscreen Embossed Crimson Envelope Opening right over the invitation card */}
      <FullscreenEmbossedEnvelope
        visible={envelopeClosed}
        recipientLabel={displayRecipient}
        onSealTap={startSoundOnInteraction}
        onOpened={() => {
          setEnvelopeClosed(false);
        }}
        onSkip={() => setEnvelopeClosed(false)}
      />

      <GoldDustCanvas className="opacity-65" />

      <div className="relative z-10 mx-auto max-w-3xl">
        <motion.article
          initial={{ opacity: 0.9, scale: 0.98 }}
          animate={
            envelopeClosed
              ? { opacity: 0.9, scale: 0.98 }
              : { opacity: 1, scale: 1 }
          }
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="on-light relative overflow-hidden rounded-[2rem] border border-champagne/55 bg-ivoire text-encre shadow-[0_36px_110px_rgba(0,0,0,0.55)]"
        >
          <div className="pointer-events-none absolute inset-4 rounded-[1.5rem] border border-champagne/40 sm:inset-6" />

          <div className="relative z-10 px-7 py-12 sm:px-14 sm:py-16">
            <div className="flex flex-col items-center text-center">
              <Monogram tone="bordeaux" size={84} />
              <p className="mt-5 text-[11px] uppercase tracking-[0.28em] text-bordeaux">
                Les familles Diarra &amp; Dione vous convient avec joie
              </p>
              <h1 className="t-1 mt-5 text-encre">
                Daba Diarra{" "}
                <em className="block italic text-bordeaux sm:inline">&amp;</em>{" "}
                Daniel Dione
              </h1>

              <div className="weft-rule my-7 w-40" />

              <p className="font-display text-2xl text-encre sm:text-3xl">
                {data.settings.weddingDateDisplay}
              </p>
              <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs uppercase tracking-[0.16em] text-brun">
                <a
                  href={WEDDING_VENUE_MAPS.eglise}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-bordeaux underline decoration-bordeaux/35 underline-offset-4 transition hover:text-encre"
                >
                  <MapPin className="h-3.5 w-3.5 shrink-0" />
                  <span>Église Universelle Parcelles</span>
                  <ExternalLink className="h-3 w-3 shrink-0" />
                </a>
                <span aria-hidden="true" className="text-taupe">
                  ·
                </span>
                <a
                  href={WEDDING_VENUE_MAPS.reception}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-bordeaux underline decoration-bordeaux/35 underline-offset-4 transition hover:text-encre"
                >
                  <MapPin className="h-3.5 w-3.5 shrink-0" />
                  <span>Salle Notre Dame du Liban</span>
                  <ExternalLink className="h-3 w-3 shrink-0" />
                </a>
              </div>
            </div>

            <div className="relative mx-auto mt-9 aspect-[16/9] max-w-xl overflow-hidden rounded-2xl shadow-lg">
              <Image
                src={data.couple.heroImage}
                alt="Daniel Dione et Daba Diarra"
                fill
                sizes="(min-width: 768px) 620px, 92vw"
                className="object-cover object-[50%_20%]"
              />
            </div>

            <div className="mx-auto mt-9 max-w-xl text-center">
              <p className="script text-4xl text-bordeaux">
                {displaySalutation}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-brun sm:text-base">
                {invitation
                  ? invitation.personalMessage
                  : "Dans la gratitude envers Dieu et dans l'union de nos deux familles, nous serions profondément honorés de célébrer notre mariage à vos côtés à Dakar."}
              </p>
            </div>

            <div className="mx-auto mt-10 max-w-xl border-y border-bordeaux/12 py-6">
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {invitedChapters.map((ch) => {
                  const mapHref =
                    ch.slug === "mariage-religieux"
                      ? WEDDING_VENUE_MAPS.eglise
                      : ch.slug === "la-reception"
                        ? WEDDING_VENUE_MAPS.reception
                        : null;

                  return (
                    <li
                      key={ch.id}
                      className="rounded-2xl bg-blanc p-4 shadow-[0_6px_20px_rgba(80,34,18,0.05)]"
                    >
                      <p className="text-[10.5px] uppercase tracking-[0.18em] text-bordeaux">
                        Chapitre {ch.romanNumeral} · {ch.dateLabel}
                      </p>
                      <p className="mt-1 font-display text-lg text-encre">
                        {ch.title}
                      </p>
                      <p className="mt-0.5 text-xs text-brun">{ch.venueLabel}</p>
                      {mapHref && (
                        <a
                          href={mapHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 inline-flex items-center gap-1 text-[11px] font-medium text-bordeaux underline decoration-bordeaux/35 underline-offset-4 hover:text-encre"
                        >
                          <MapPin className="h-3 w-3" />
                          <span>Ouvrir sur Google Maps</span>
                        </a>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-3.5">
              <Link href="/galeries" className="btn btn-primary text-sm">
                <Images className="h-4 w-4" />
                <span>Découvrir la galerie</span>
              </Link>

              <Link href="/" className="btn btn-ghost text-sm">
                <span>Explorer le site</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={() => setEnvelopeClosed(true)}
                className="inline-flex items-center gap-1.5 text-xs text-taupe transition hover:text-bordeaux"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Refermer l&apos;enveloppe</span>
              </button>
            </div>
          </div>
        </motion.article>
      </div>
    </div>
  );
}
