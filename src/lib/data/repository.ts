import type { ChapterStatus, SiteMode, VisibilityLevel } from "@/types/wedding";

export const SITE_MODE_META: Record<
  SiteMode,
  {
    label: string;
    shortLabel: string;
    description: string;
    heroOverline: string;
    primaryCtaLabel: string;
    primaryCtaHref: string;
    secondaryCtaLabel: string;
    secondaryCtaHref: string;
  }
> = {
  before: {
    label: "Mode 01 — Avant le mariage",
    shortLabel: "Samedi 16 Janvier 2027 · Dakar",
    description:
      "Met en avant l'invitation, le compte à rebours, l'histoire du couple, les chapitres et les galeries.",
    heroOverline: "INVITATION & CHRONIQUE D'UNE UNION",
    primaryCtaLabel: "Ouvrir l'invitation",
    primaryCtaHref: "/invitation",
    secondaryCtaLabel: "Explorer les galeries",
    secondaryCtaHref: "/galeries",
  },
  during: {
    label: "Mode 02 — Le mariage",
    shortLabel: "Célébration · Dakar",
    description:
      "Met en avant les cérémonies du jour, le programme et les premiers souvenirs.",
    heroOverline: "CÉLÉBRATION EN COURS · DAKAR",
    primaryCtaLabel: "Explorer les galeries",
    primaryCtaHref: "/galeries",
    secondaryCtaLabel: "Voir le programme du jour",
    secondaryCtaHref: "/programme",
  },
  after: {
    label: "Mode 03 — Après le mariage",
    shortLabel: "Album & Mémoire",
    description:
      "Transforme le site en patrimoine numérique : albums complets, films et livre d'or.",
    heroOverline: "PATRIMOINE & MÉMOIRE D'UNE ALLIANCE",
    primaryCtaLabel: "Explorer les albums",
    primaryCtaHref: "/galeries",
    secondaryCtaLabel: "Ouvrir le livre d'or",
    secondaryCtaHref: "/livre-dor",
  },
};

export const CHAPTER_STATUS_META: Record<
  ChapterStatus,
  {
    label: string;
    shortLabel: string;
    badgeTone: "brass" | "indigo" | "sage" | "garnet" | "muted";
    hasGalleryAvailable: boolean;
    isPubliclyVisible: boolean;
  }
> = {
  draft: {
    label: "Brouillon",
    shortLabel: "Brouillon",
    badgeTone: "muted",
    hasGalleryAvailable: false,
    isPubliclyVisible: false,
  },
  upcoming: {
    label: "À venir",
    shortLabel: "À venir",
    badgeTone: "indigo",
    hasGalleryAvailable: false,
    isPubliclyVisible: true,
  },
  ongoing: {
    label: "En cours",
    shortLabel: "En cours",
    badgeTone: "garnet",
    hasGalleryAvailable: true,
    isPubliclyVisible: true,
  },
  completed: {
    label: "Cérémonie terminée",
    shortLabel: "Cérémonie vécue",
    badgeTone: "brass",
    hasGalleryAvailable: false,
    isPubliclyVisible: true,
  },
  preparing: {
    label: "Souvenirs en préparation",
    shortLabel: "En préparation",
    badgeTone: "brass",
    hasGalleryAvailable: false,
    isPubliclyVisible: true,
  },
  partial: {
    label: "Souvenirs partiellement disponibles",
    shortLabel: "Premiers souvenirs",
    badgeTone: "sage",
    hasGalleryAvailable: true,
    isPubliclyVisible: true,
  },
  published: {
    label: "Album complet publié",
    shortLabel: "Album publié",
    badgeTone: "sage",
    hasGalleryAvailable: true,
    isPubliclyVisible: true,
  },
  private: {
    label: "Chapitre privé",
    shortLabel: "Privé",
    badgeTone: "muted",
    hasGalleryAvailable: false,
    isPubliclyVisible: false,
  },
};

export const VISIBILITY_META: Record<VisibilityLevel, string> = {
  public: "Public",
  guests: "Réservé aux invités",
  family_private: "Album familial privé",
  couple_only: "Réservé aux mariés",
  admin: "Administration uniquement",
};

export function generateICSFile(params: {
  title: string;
  description: string;
  location: string;
  startUTC: string; // YYYYMMDDTHHMMSSZ
  endUTC: string;
}): string {
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Majeli Connect//Daba et Daniel 2027//FR",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `DTSTART:${params.startUTC}`,
    `DTEND:${params.endUTC}`,
    `SUMMARY:${params.title}`,
    `DESCRIPTION:${params.description.replace(/\n/g, "\\n")}`,
    `LOCATION:${params.location}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}
