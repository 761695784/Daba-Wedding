"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import QRCode from "qrcode";
import {
  ArrowLeft,
  BookOpen,
  Camera,
  Check,
  Copy,
  Download,
  ExternalLink,
  Feather,
  Heart,
  ImagePlus,
  LayoutDashboard,
  Plus,
  QrCode,
  RotateCcw,
  Settings,
  ShieldAlert,
  Star,
  Trash2,
  Users,
  X,
} from "lucide-react";
import { Monogram } from "@/components/brand/Monogram";
import { useWeddingStore } from "@/components/providers/WeddingStoreProvider";
import {
  CHAPTER_STATUS_META,
  SITE_MODE_META,
  VISIBILITY_META,
} from "@/lib/data/repository";
import { getBackendConnectionStatus } from "@/lib/supabase/client-blueprint";
import type {
  ChapterStatus,
  SiteMode,
  VisibilityLevel,
} from "@/types/wedding";

type AdminTab =
  | "dashboard"
  | "settings"
  | "story"
  | "chapters"
  | "media"
  | "guests"
  | "moderation";

export function AdminStudio() {
  const {
    data,
    setSiteMode,
    updateSettings,
    updateChapter,
    setChapterStatus,
    addChapter,
    updateMilestone,
    addMilestone,
    updateQuestionAnswer,
    addMediaItems,
    updateMediaItem,
    deleteMediaItem,
    addInvitation,
    moderateGuestbookEntry,
    deleteGuestbookEntry,
    moderateContribution,
    resetDemoData,
  } = useWeddingStore();

  const backendStatus = getBackendConnectionStatus();
  const [tab, setTab] = useState<AdminTab>("dashboard");
  const [toast, setToast] = useState<string | null>(null);

  // Forms local states
  const [newChapterTitle, setNewChapterTitle] = useState("");
  const [newChapterSubtitle, setNewChapterSubtitle] = useState("");
  const [newChapterDate, setNewChapterDate] = useState("");

  const [newMilestoneTitle, setNewMilestoneTitle] = useState("");
  const [newMilestonePeriod, setNewMilestonePeriod] = useState("");
  const [newMilestoneText, setNewMilestoneText] = useState("");

  const [uploadChapterSlug, setUploadChapterSlug] = useState("la-dot");
  const [uploadCaption, setUploadCaption] = useState("");

  const [guestName, setGuestName] = useState("");
  const [guestSalutation, setGuestSalutation] = useState("");
  const [guestFamily, setGuestFamily] = useState("Proches & Amis");
  const [guestMaxCompanions, setGuestMaxCompanions] = useState(1);
  const [guestMessage, setGuestMessage] = useState(
    "Nous serions très heureux de partager ce moment précieux avec vous à Dakar."
  );
  const [guestCeremonies, setGuestCeremonies] = useState<string[]>([
    "mariage-religieux",
    "la-reception",
  ]);
  const [rsvpSearch, setRsvpSearch] = useState("");
  const [qrModal, setQrModal] = useState<{
    guestName: string;
    url: string;
    qrDataUrl: string;
  } | null>(null);

  const notify = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2600);
  };

  // Metrics
  const pendingGuestbook = data.guestbook.filter(
    (g) => g.moderationStatus === "pending"
  );
  const pendingContribs = data.contributions.filter(
    (c) => c.moderationStatus === "pending"
  );
  const totalModerationQueue = pendingGuestbook.length + pendingContribs.length;
  const confirmedRsvps = data.rsvps.filter((r) => r.attending === "yes");
  const totalHeadcount = confirmedRsvps.reduce(
    (acc, r) => acc + 1 + r.companionsCount,
    0
  );

  // Handlers
  const handleCreateChapter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newChapterTitle.trim()) return;
    const slug = newChapterTitle
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    addChapter({
      slug: slug || `chapitre-${Date.now()}`,
      romanNumeral: String(data.chapters.length + 1),
      title: newChapterTitle.trim(),
      subtitle: newChapterSubtitle.trim() || "Nouveau chapitre de notre vie",
      atmosphere: "future",
      status: "upcoming",
      visibility: "public",
      dateLabel: newChapterDate.trim() || "À définir",
      timeLabel: "À préciser",
      venueLabel: "Dakar, Sénégal",
      coverImage: "/images/demo/story-encounter.jpg",
      isDemoMedia: true,
      introduction:
        "Nouveau chapitre ajouté depuis l'atelier d'administration.",
      waitingMessage:
        "Ce chapitre s'ouvrira bientôt avec ses premières photographies.",
      highlights: [
        {
          id: `hl-${Date.now()}`,
          title: "Temps fort du chapitre",
          detail: "Modifiable à tout moment depuis l'administration.",
        },
      ],
      allowDownloads: false,
    });
    setNewChapterTitle("");
    setNewChapterSubtitle("");
    setNewChapterDate("");
    notify("Nouveau chapitre ajouté au livre du mariage.");
  };

  const handleMultiPhotoUpload = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const selected = Array.from(e.target.files ?? []);
    if (selected.length === 0) return;

    const readImage = (file: File): Promise<string> =>
      new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = () =>
          resolve(
            typeof reader.result === "string"
              ? reader.result
              : "/images/demo/hero-couple.jpg"
          );
        reader.onerror = () => resolve("/images/demo/hero-couple.jpg");
        reader.readAsDataURL(file);
      });

    const newItems = [];
    for (const file of selected.slice(0, 12)) {
      const src = await readImage(file);
      newItems.push({
        chapterSlug: uploadChapterSlug,
        albumId: `alb-${uploadChapterSlug}`,
        title: file.name.replace(/\.[^.]+$/, ""),
        caption: uploadCaption.trim() || "Importé depuis l'atelier",
        src,
        aspect: "landscape" as const,
        featured: false,
        isPublished: true,
        isDemoMedia: false,
        allowDownload: true,
      });
    }

    addMediaItems(newItems);
    setUploadCaption("");
    e.target.value = "";
    notify(
      `${newItems.length} photographie${newItems.length > 1 ? "s" : ""} ajoutée${newItems.length > 1 ? "s" : ""} à l'album.`
    );
  };

  const handleCreateInvitation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) return;
    const randomToken = `${guestName
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .slice(0, 16)}-${Math.random().toString(36).slice(2, 7)}`;

    addInvitation({
      token: randomToken,
      guestName: guestName.trim(),
      salutation: guestSalutation.trim() || `Cher(e) ${guestName.trim()},`,
      familyGroup: guestFamily,
      invitedCeremonySlugs:
        guestCeremonies.length > 0 ? guestCeremonies : ["mariage-religieux"],
      maxCompanions: guestMaxCompanions,
      personalMessage: guestMessage.trim(),
      visibility: "guests",
    });

    setGuestName("");
    setGuestSalutation("");
    notify("Invitation personnalisée générée avec lien individuel.");
  };

  const openInvitationQR = async (invToken: string, name: string) => {
    const url = `${window.location.origin}/invitation/${invToken}`;
    const qrDataUrl = await QRCode.toDataURL(url, {
      width: 260,
      margin: 2,
      color: { dark: "#3B0B13", light: "#FBF7F0" },
    });
    setQrModal({ guestName: name, url, qrDataUrl });
  };

  const handleExportRsvpCSV = () => {
    const headers = [
      "Nom",
      "Contact",
      "Présence",
      "Accompagnants",
      "Cérémonies",
      "Note",
      "Message",
      "Date",
    ];
    const rows = data.rsvps.map((r) => [
      r.guestName,
      r.emailOrPhone,
      r.attending === "yes" ? "Présent" : "Absent",
      String(r.companionsCount),
      r.ceremonySlugs.join(" | "),
      r.dietaryOrNote ?? "",
      r.messageToCouple ?? "",
      r.submittedAtISO,
    ]);
    const csv = [headers, ...rows]
      .map((line) =>
        line.map((cell) => `"${cell.replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "rsvp-daba-et-daniel.csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    notify("Export CSV téléchargé.");
  };

  const filteredRsvps = data.rsvps.filter((r) =>
    `${r.guestName} ${r.emailOrPhone}`
      .toLowerCase()
      .includes(rsvpSearch.toLowerCase())
  );

  const navItems: {
    id: AdminTab;
    label: string;
    icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
    badge?: number;
  }[] = [
    { id: "dashboard", label: "Tableau de bord", icon: LayoutDashboard },
    { id: "settings", label: "Identité & Modes", icon: Settings },
    { id: "story", label: "Histoire & Regards", icon: Heart },
    { id: "chapters", label: "Chapitres", icon: BookOpen },
    { id: "media", label: "Photos & Albums", icon: Camera },
    { id: "guests", label: "Invités & RSVP", icon: Users },
    {
      id: "moderation",
      label: "Modération",
      icon: Feather,
      badge: totalModerationQueue > 0 ? totalModerationQueue : undefined,
    },
  ];

  return (
    <div className="min-h-screen bg-stone/45 text-ink">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 border-b border-ink/12 bg-indigo-night text-paper">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 py-3.5 sm:px-8">
          <div className="flex items-center gap-3">
            <Monogram tone="brass" size={34} />
            <div>
              <p className="font-mono text-[9.5px] uppercase tracking-[0.28em] text-brass-glow">
                Atelier d&apos;Administration
              </p>
              <p className="font-display text-lg text-paper">
                Daba Diarra &amp; Daniel Dione
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden border border-brass/35 px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.18em] text-brass-glow md:inline-block">
              {backendStatus.label}
            </span>
            <Link
              href="/"
              className="inline-flex items-center gap-2 border border-paper/25 px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-paper transition hover:border-brass-glow hover:text-brass-glow"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Voir le site</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Security & Demo Mode Banner */}
      <div className="border-b border-brass/30 bg-paper px-4 py-3 sm:px-8">
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-2 text-xs text-ink-muted sm:flex-row sm:items-center">
          <p className="flex items-center gap-2">
            <ShieldAlert className="h-4 w-4 shrink-0 text-brass-deep" />
            <span>
              <strong className="font-medium text-ink">
                Atelier en mode démonstration :
              </strong>{" "}
              les modifications sont enregistrées dans votre navigateur afin de
              tester chaque parcours en direct. En production, cet espace sera
              protégé par authentification serveur Supabase (rôle{" "}
              <code>couple_admin</code>).
            </span>
          </p>
          <button
            type="button"
            onClick={() => {
              resetDemoData();
              notify("Données de démonstration réinitialisées.");
            }}
            className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-garnet hover:underline"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Réinitialiser démo</span>
          </button>
        </div>
      </div>

      {/* Main Layout */}
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-8 px-4 py-8 sm:px-8 lg:grid-cols-12">
        {/* Sidebar Navigation */}
        <aside className="lg:col-span-3">
          <nav
            aria-label="Sections d'administration"
            className="flex gap-1.5 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0"
          >
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`flex shrink-0 items-center justify-between gap-3 border px-4 py-3 text-left text-xs transition ${
                    active
                      ? "border-indigo-night bg-indigo-night text-paper"
                      : "border-ink/10 bg-paper text-ink-muted hover:border-brass hover:text-ink"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4" strokeWidth={1.5} />
                    <span className="font-medium">{item.label}</span>
                  </span>
                  {item.badge !== undefined && (
                    <span className="rounded-full bg-garnet px-2 py-0.5 font-mono text-[10px] text-paper">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Active Panel */}
        <main className="lg:col-span-9">
          {toast && (
            <div
              role="status"
              className="mb-6 flex items-center justify-between border border-sage/40 bg-sage/10 px-4 py-3 text-xs text-sage"
            >
              <span>{toast}</span>
              <button type="button" onClick={() => setToast(null)}>
                <X className="h-4 w-4" />
              </button>
            </div>
          )}

          {/* ==================== DASHBOARD ==================== */}
          {tab === "dashboard" && (
            <div className="space-y-8">
              <div>
                <h1 className="font-display text-4xl font-light text-ink">
                  Tableau de bord du mariage
                </h1>
                <p className="mt-1 text-sm text-ink-muted">
                  Pilotez le mode temporel, les chapitres, les albums, les
                  invitations et la modération en un seul endroit.
                </p>
              </div>

              {/* 3 Temporal Modes Switcher */}
              <div className="border border-ink/12 bg-paper p-6">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.26em] text-brass-deep">
                  Mode actif du site public
                </p>
                <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
                  {(["before", "during", "after"] as SiteMode[]).map((m) => {
                    const meta = SITE_MODE_META[m];
                    const active = data.settings.mode === m;
                    return (
                      <button
                        key={m}
                        type="button"
                        onClick={() => {
                          setSiteMode(m);
                          notify(`Site basculé en « ${meta.shortLabel} ».`);
                        }}
                        className={`border p-4 text-left transition ${
                          active
                            ? "border-indigo-night bg-indigo-night text-paper"
                            : "border-ink/12 bg-paper text-ink hover:border-brass"
                        }`}
                      >
                        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-brass-glow">
                          {active ? "Actif" : "Activer"}
                        </p>
                        <p className="mt-1 font-display text-xl">
                          {meta.shortLabel}
                        </p>
                        <p
                          className={`mt-1.5 text-xs leading-relaxed ${
                            active ? "text-paper/75" : "text-ink-muted"
                          }`}
                        >
                          {meta.description}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Key Stats Grid */}
              <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                {[
                  {
                    label: "Chapitres actifs",
                    value: data.chapters.filter((c) => c.status !== "draft")
                      .length,
                    sub: `${data.chapters.length} au total`,
                  },
                  {
                    label: "Photographies",
                    value: data.media.length,
                    sub: `${data.films.length} emplacements films`,
                  },
                  {
                    label: "Confirmations RSVP",
                    value: data.rsvps.length,
                    sub: `${totalHeadcount} personne(s) confirmée(s)`,
                  },
                  {
                    label: "En attente de validation",
                    value: totalModerationQueue,
                    sub: `${pendingGuestbook.length} livre d'or · ${pendingContribs.length} médias`,
                  },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="border border-ink/12 bg-paper p-5"
                  >
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-muted">
                      {stat.label}
                    </p>
                    <p className="mt-2 font-display text-4xl font-light text-ink">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-[11px] text-ink-muted">{stat.sub}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ==================== SETTINGS ==================== */}
          {tab === "settings" && (
            <div className="space-y-6 border border-ink/12 bg-paper p-6 sm:p-8">
              <h1 className="font-display text-3xl font-light text-ink">
                Identité, textes &amp; confidentialité
              </h1>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[0.22em] text-ink-muted">
                    Nom de l&apos;expérience
                  </label>
                  <input
                    type="text"
                    value={data.settings.experienceTitle}
                    onChange={(e) =>
                      updateSettings({ experienceTitle: e.target.value })
                    }
                    className="mt-1.5 w-full border border-ink/20 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[0.22em] text-ink-muted">
                    Date affichée
                  </label>
                  <input
                    type="text"
                    value={data.settings.weddingDateDisplay}
                    onChange={(e) =>
                      updateSettings({ weddingDateDisplay: e.target.value })
                    }
                    className="mt-1.5 w-full border border-ink/20 px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono text-[10px] uppercase tracking-[0.22em] text-ink-muted">
                  Sous-titre éditorial
                </label>
                <textarea
                  rows={2}
                  value={data.settings.tagline}
                  onChange={(e) => updateSettings({ tagline: e.target.value })}
                  className="mt-1.5 w-full border border-ink/20 px-3.5 py-2.5 text-sm"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 border-t border-ink/10 pt-5 sm:grid-cols-2">
                <label className="flex items-center gap-3 text-sm">
                  <input
                    type="checkbox"
                    checked={!data.settings.allowSearchIndexing}
                    onChange={(e) =>
                      updateSettings({
                        allowSearchIndexing: !e.target.checked,
                      })
                    }
                    className="accent-indigo-night"
                  />
                  <span>Désactiver l&apos;indexation moteurs de recherche (noindex)</span>
                </label>
                <label className="flex items-center gap-3 text-sm">
                  <input
                    type="checkbox"
                    checked={data.settings.showStudioSignature}
                    onChange={(e) =>
                      updateSettings({ showStudioSignature: e.target.checked })
                    }
                    className="accent-indigo-night"
                  />
                  <span>Afficher la signature Majeli Connect en pied de page</span>
                </label>
              </div>

              {/* Brand Kit & Vector Monogram Exports */}
              <div className="border-t border-ink/10 pt-6">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.26em] text-brass-deep">
                  Kit identité vectoriel (SVG · Impression, menus, sceaux &amp; vidéos)
                </p>
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                  {[
                    { file: "monogram-primary.svg", label: "Monogramme Laiton", dark: true },
                    { file: "monogram-dark.svg", label: "Version Sombre", dark: false },
                    { file: "monogram-light.svg", label: "Version Claire", dark: true },
                    { file: "monogram-mono.svg", label: "Monochrome", dark: false },
                    { file: "logo-signature.svg", label: "Signature Complète", dark: false },
                    { file: "seal-wax.svg", label: "Sceau de Cire", dark: true },
                    { file: "monogram-compact.svg", label: "Compact / Favicon", dark: false },
                  ].map((asset) => (
                    <a
                      key={asset.file}
                      href={`/brand/${asset.file}`}
                      download={asset.file}
                      className={`group flex flex-col items-center justify-between border border-ink/12 p-4 text-center transition hover:border-brass ${
                        asset.dark ? "bg-indigo-night text-paper" : "bg-paper text-ink"
                      }`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={`/brand/${asset.file}`}
                        alt={asset.label}
                        className="h-16 w-auto object-contain"
                      />
                      <span className="mt-3 font-mono text-[9.5px] uppercase tracking-[0.16em] opacity-80 group-hover:opacity-100">
                        {asset.label} ↓
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ==================== STORY & DUAL PERSPECTIVES ==================== */}
          {tab === "story" && (
            <div className="space-y-8">
              {/* Story Milestones */}
              <div className="border border-ink/12 bg-paper p-6 sm:p-8">
                <h1 className="font-display text-3xl font-light text-ink">
                  Chronique de leur histoire d&apos;amour
                </h1>
                <p className="mt-1 text-xs text-ink-muted">
                  Remplacez les textes temporaires par le véritable récit de
                  Daba et Daniel : les modifications sont visibles immédiatement
                  sur <Link href="/histoire" className="underline">/histoire</Link>.
                </p>

                <div className="mt-6 space-y-5">
                  {data.storyMilestones.map((m) => (
                    <div
                      key={m.id}
                      className="border border-ink/12 bg-stone/35 p-4 space-y-3"
                    >
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <input
                          type="text"
                          value={m.title}
                          onChange={(e) =>
                            updateMilestone(m.id, {
                              title: e.target.value,
                              isDemoContent: false,
                            })
                          }
                          className="border border-ink/15 bg-paper px-3 py-2 text-sm font-medium"
                        />
                        <input
                          type="text"
                          value={m.periodLabel}
                          onChange={(e) =>
                            updateMilestone(m.id, {
                              periodLabel: e.target.value,
                              isDemoContent: false,
                            })
                          }
                          className="border border-ink/15 bg-paper px-3 py-2 text-sm"
                        />
                      </div>
                      <textarea
                        rows={3}
                        value={m.narrative}
                        onChange={(e) =>
                          updateMilestone(m.id, {
                            narrative: e.target.value,
                            isDemoContent: false,
                          })
                        }
                        className="w-full border border-ink/15 bg-paper px-3 py-2 text-xs leading-relaxed"
                      />
                    </div>
                  ))}
                </div>

                {/* Add new milestone */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!newMilestoneTitle.trim() || !newMilestoneText.trim())
                      return;
                    addMilestone({
                      chapterCode: "SOUVENIR",
                      periodLabel: newMilestonePeriod.trim() || "Date à préciser",
                      title: newMilestoneTitle.trim(),
                      narrative: newMilestoneText.trim(),
                      imageUrl: "/images/demo/detail-hands-rings.jpg",
                      isDemoContent: false,
                      isPublished: true,
                    });
                    setNewMilestoneTitle("");
                    setNewMilestonePeriod("");
                    setNewMilestoneText("");
                    notify("Nouvelle étape ajoutée à l'histoire du couple.");
                  }}
                  className="mt-6 space-y-3 border-t border-ink/10 pt-6"
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-brass-deep">
                    Ajouter une nouvelle étape
                  </p>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <input
                      type="text"
                      value={newMilestoneTitle}
                      onChange={(e) => setNewMilestoneTitle(e.target.value)}
                      placeholder="Titre de l'étape"
                      className="border border-ink/20 px-3 py-2 text-sm"
                    />
                    <input
                      type="text"
                      value={newMilestonePeriod}
                      onChange={(e) => setNewMilestonePeriod(e.target.value)}
                      placeholder="Période ou date"
                      className="border border-ink/20 px-3 py-2 text-sm"
                    />
                  </div>
                  <textarea
                    rows={2}
                    value={newMilestoneText}
                    onChange={(e) => setNewMilestoneText(e.target.value)}
                    placeholder="Récit authentique..."
                    className="w-full border border-ink/20 px-3 py-2 text-sm"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 bg-indigo-night px-4 py-2.5 font-mono text-[10.5px] uppercase tracking-[0.2em] text-paper hover:bg-brass-deep"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Ajouter cette étape</span>
                  </button>
                </form>
              </div>

              {/* Dual Perspectives Editor */}
              <div className="border border-ink/12 bg-paper p-6 sm:p-8">
                <h2 className="font-display text-3xl font-light text-ink">
                  Regards croisés — Réponses de Daba &amp; Daniel
                </h2>
                <div className="mt-5 space-y-5">
                  {data.coupleQuestions.map((q) => (
                    <div
                      key={q.id}
                      className="border border-ink/12 bg-stone/35 p-4"
                    >
                      <p className="font-display text-xl text-ink">
                        {q.order}. {q.question}
                      </p>
                      <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
                        <div>
                          <label className="font-mono text-[10px] uppercase tracking-[0.2em] text-brass-deep">
                            Réponse de Daba
                          </label>
                          <textarea
                            rows={2}
                            value={q.dabaAnswer.text}
                            onChange={(e) =>
                              updateQuestionAnswer(q.id, "daba", e.target.value)
                            }
                            className="mt-1 w-full border border-ink/15 bg-paper p-2.5 text-xs"
                          />
                        </div>
                        <div>
                          <label className="font-mono text-[10px] uppercase tracking-[0.2em] text-brass-deep">
                            Réponse de Daniel
                          </label>
                          <textarea
                            rows={2}
                            value={q.danielAnswer.text}
                            onChange={(e) =>
                              updateQuestionAnswer(
                                q.id,
                                "daniel",
                                e.target.value
                              )
                            }
                            className="mt-1 w-full border border-ink/15 bg-paper p-2.5 text-xs"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ==================== CHAPTERS ==================== */}
          {tab === "chapters" && (
            <div className="space-y-6">
              <div className="border border-ink/12 bg-paper p-6 sm:p-8">
                <h1 className="font-display text-3xl font-light text-ink">
                  Gestion des chapitres &amp; états de publication
                </h1>
                <p className="mt-1 text-xs text-ink-muted">
                  Faites évoluer chaque cérémonie de « À venir » à « Souvenirs
                  en préparation », « Premiers souvenirs » puis « Album complet
                  publié ».
                </p>

                <div className="mt-6 space-y-4">
                  {data.chapters.map((ch) => (
                    <div
                      key={ch.id}
                      className="grid grid-cols-1 gap-4 border border-ink/12 bg-stone/30 p-5 md:grid-cols-12 md:items-center"
                    >
                      <div className="md:col-span-5">
                        <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-brass-deep">
                          Chapitre {ch.romanNumeral}
                        </p>
                        <p className="font-display text-2xl text-ink">
                          {ch.title}
                        </p>
                        <p className="text-xs text-ink-muted">
                          {ch.dateLabel} · {ch.venueLabel}
                        </p>
                      </div>

                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:col-span-5">
                        <div>
                          <label className="block font-mono text-[9.5px] uppercase tracking-[0.2em] text-ink-muted">
                            État
                          </label>
                          <select
                            value={ch.status}
                            onChange={(e) => {
                              setChapterStatus(
                                ch.id,
                                e.target.value as ChapterStatus
                              );
                              notify(`Statut de « ${ch.title} » mis à jour.`);
                            }}
                            className="mt-1 w-full border border-ink/20 bg-paper px-2.5 py-2 text-xs"
                          >
                            {(
                              Object.keys(CHAPTER_STATUS_META) as ChapterStatus[]
                            ).map((st) => (
                              <option key={st} value={st}>
                                {CHAPTER_STATUS_META[st].label}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block font-mono text-[9.5px] uppercase tracking-[0.2em] text-ink-muted">
                            Visibilité
                          </label>
                          <select
                            value={ch.visibility}
                            onChange={(e) =>
                              updateChapter(ch.id, {
                                visibility: e.target.value as VisibilityLevel,
                              })
                            }
                            className="mt-1 w-full border border-ink/20 bg-paper px-2.5 py-2 text-xs"
                          >
                            {(
                              Object.keys(VISIBILITY_META) as VisibilityLevel[]
                            ).map((v) => (
                              <option key={v} value={v}>
                                {VISIBILITY_META[v]}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="flex items-center justify-end gap-2 md:col-span-2">
                        <Link
                          href={`/chapitres/${ch.slug}`}
                          className="inline-flex items-center gap-1.5 border border-ink/20 bg-paper px-3 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-ink hover:border-brass"
                        >
                          <span>Voir</span>
                          <ExternalLink className="h-3 w-3" />
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Add Future Chapter */}
                <form
                  onSubmit={handleCreateChapter}
                  className="mt-8 space-y-3 border-t border-ink/12 pt-6"
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-brass-deep">
                    Créer un nouveau chapitre (ex. Voyage de noces, 1er anniversaire)
                  </p>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <input
                      type="text"
                      value={newChapterTitle}
                      onChange={(e) => setNewChapterTitle(e.target.value)}
                      placeholder="Titre du chapitre"
                      className="border border-ink/20 px-3 py-2.5 text-sm"
                    />
                    <input
                      type="text"
                      value={newChapterSubtitle}
                      onChange={(e) => setNewChapterSubtitle(e.target.value)}
                      placeholder="Sous-titre"
                      className="border border-ink/20 px-3 py-2.5 text-sm"
                    />
                    <input
                      type="text"
                      value={newChapterDate}
                      onChange={(e) => setNewChapterDate(e.target.value)}
                      placeholder="Date ou année"
                      className="border border-ink/20 px-3 py-2.5 text-sm"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 bg-indigo-night px-5 py-2.5 font-mono text-[10.5px] uppercase tracking-[0.2em] text-paper hover:bg-brass-deep"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Créer le chapitre</span>
                  </button>
                </form>
              </div>
            </div>
          )}

          {/* ==================== MEDIA & PHOTOS ==================== */}
          {tab === "media" && (
            <div className="space-y-6 border border-ink/12 bg-paper p-6 sm:p-8">
              <h1 className="font-display text-3xl font-light text-ink">
                Médiathèque &amp; import multiple
              </h1>
              <p className="text-xs text-ink-muted">
                Importez plusieurs photographies simultanément (ex. vos vraies
                photos de la dot ou de la mairie) dans le chapitre de votre
                choix.
              </p>

              {/* Batch Uploader */}
              <div className="grid grid-cols-1 gap-4 border border-brass/35 bg-stone/45 p-5 sm:grid-cols-3">
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[0.22em] text-ink-muted">
                    Chapitre cible
                  </label>
                  <select
                    value={uploadChapterSlug}
                    onChange={(e) => setUploadChapterSlug(e.target.value)}
                    className="mt-1 w-full border border-ink/20 bg-paper px-3 py-2.5 text-xs"
                  >
                    {data.chapters.map((c) => (
                      <option key={c.id} value={c.slug}>
                        {c.romanNumeral}. {c.title}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[0.22em] text-ink-muted">
                    Légende par défaut
                  </label>
                  <input
                    type="text"
                    value={uploadCaption}
                    onChange={(e) => setUploadCaption(e.target.value)}
                    placeholder="Ex. Cérémonie officielle"
                    className="mt-1 w-full border border-ink/20 bg-paper px-3 py-2.5 text-xs"
                  />
                </div>
                <div className="flex items-end">
                  <label className="flex w-full cursor-pointer items-center justify-center gap-2 bg-indigo-night px-4 py-2.5 font-mono text-[10.5px] uppercase tracking-[0.2em] text-paper hover:bg-brass-deep">
                    <ImagePlus className="h-4 w-4" />
                    <span>Importer photos</span>
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handleMultiPhotoUpload}
                      className="sr-only"
                    />
                  </label>
                </div>
              </div>

              {/* Media Items Grid */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {data.media.map((m) => (
                  <div
                    key={m.id}
                    className="flex flex-col border border-ink/12 bg-paper"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone">
                      <Image
                        src={m.src}
                        alt={m.title}
                        fill
                        sizes="300px"
                        className="object-cover"
                      />
                      {m.isDemoMedia && (
                        <span className="absolute left-2 top-2 bg-indigo-night/80 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.18em] text-brass-glow">
                          Temporaire
                        </span>
                      )}
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-3.5">
                      <div>
                        <p className="font-display text-lg text-ink">
                          {m.title}
                        </p>
                        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                          {m.chapterSlug}
                        </p>
                      </div>
                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-ink/10 pt-3">
                        <div className="flex gap-1.5">
                          <button
                            type="button"
                            onClick={() =>
                              updateMediaItem(m.id, { featured: !m.featured })
                            }
                            title="Mettre en avant"
                            className={`border px-2 py-1 text-[10px] ${
                              m.featured
                                ? "border-brass bg-brass/20 text-brass-deep"
                                : "border-ink/15 text-ink-muted"
                            }`}
                          >
                            <Star className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              updateMediaItem(m.id, {
                                isPublished: !m.isPublished,
                              })
                            }
                            className={`border px-2 py-1 font-mono text-[9.5px] uppercase ${
                              m.isPublished
                                ? "border-sage/40 bg-sage/10 text-sage"
                                : "border-ink/15 text-ink-muted"
                            }`}
                          >
                            {m.isPublished ? "Publié" : "Masqué"}
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            if (
                              window.confirm(
                                `Supprimer "${m.title}" de la médiathèque ?`
                              )
                            ) {
                              deleteMediaItem(m.id);
                              notify("Média supprimé.");
                            }
                          }}
                          aria-label={`Supprimer ${m.title}`}
                          className="text-garnet/80 hover:text-garnet"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ==================== GUESTS & RSVP ==================== */}
          {tab === "guests" && (
            <div className="space-y-8">
              {/* Create Personalized Invitation */}
              <div className="border border-ink/12 bg-paper p-6 sm:p-8">
                <h1 className="font-display text-3xl font-light text-ink">
                  Générateur d&apos;invitations personnalisées &amp; QR Codes
                </h1>
                <form
                  onSubmit={handleCreateInvitation}
                  className="mt-5 space-y-4"
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <input
                      type="text"
                      required
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder="Nom de l'invité / Famille *"
                      className="border border-ink/20 px-3.5 py-2.5 text-sm"
                    />
                    <input
                      type="text"
                      value={guestSalutation}
                      onChange={(e) => setGuestSalutation(e.target.value)}
                      placeholder="Formule (ex. Cher oncle Paul,)"
                      className="border border-ink/20 px-3.5 py-2.5 text-sm"
                    />
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={guestFamily}
                        onChange={(e) => setGuestFamily(e.target.value)}
                        placeholder="Groupe"
                        className="w-full border border-ink/20 px-3 py-2.5 text-sm"
                      />
                      <input
                        type="number"
                        min={0}
                        max={8}
                        value={guestMaxCompanions}
                        onChange={(e) =>
                          setGuestMaxCompanions(Number(e.target.value))
                        }
                        title="Accompagnants autorisés"
                        className="w-20 border border-ink/20 px-2.5 py-2.5 text-sm"
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {data.chapters
                      .filter((c) => c.status !== "draft")
                      .map((c) => {
                        const checked = guestCeremonies.includes(c.slug);
                        return (
                          <button
                            key={c.id}
                            type="button"
                            onClick={() =>
                              setGuestCeremonies((prev) =>
                                prev.includes(c.slug)
                                  ? prev.filter((s) => s !== c.slug)
                                  : [...prev, c.slug]
                              )
                            }
                            className={`border px-3 py-1.5 text-xs ${
                              checked
                                ? "border-indigo-night bg-indigo-night text-paper"
                                : "border-ink/20 text-ink-muted"
                            }`}
                          >
                            {c.romanNumeral}. {c.title}
                          </button>
                        );
                      })}
                  </div>

                  <textarea
                    rows={2}
                    value={guestMessage}
                    onChange={(e) => setGuestMessage(e.target.value)}
                    className="w-full border border-ink/20 px-3.5 py-2.5 text-xs"
                  />

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 bg-indigo-night px-5 py-2.5 font-mono text-[10.5px] uppercase tracking-[0.2em] text-paper hover:bg-brass-deep"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Générer l&apos;invitation personnelle</span>
                  </button>
                </form>

                {/* Invitations List */}
                <div className="mt-7 divide-y divide-ink/10 border-t border-ink/12">
                  {data.invitations.map((inv) => (
                    <div
                      key={inv.id}
                      className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center"
                    >
                      <div>
                        <p className="font-display text-xl text-ink">
                          {inv.guestName}
                        </p>
                        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                          {inv.familyGroup} · Max {inv.maxCompanions}{" "}
                          accompagnant(s) · /invitation/{inv.token}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <Link
                          href={`/invitation/${inv.token}`}
                          className="inline-flex items-center gap-1.5 border border-ink/20 px-3 py-1.5 font-mono text-[10px] uppercase text-ink hover:border-brass"
                        >
                          <ExternalLink className="h-3 w-3" />
                          <span>Ouvrir</span>
                        </Link>
                        <button
                          type="button"
                          onClick={() => {
                            void navigator.clipboard.writeText(
                              `${window.location.origin}/invitation/${inv.token}`
                            );
                            notify("Lien WhatsApp copié dans le presse-papiers.");
                          }}
                          className="inline-flex items-center gap-1.5 border border-ink/20 px-3 py-1.5 font-mono text-[10px] uppercase text-ink hover:border-brass"
                        >
                          <Copy className="h-3 w-3" />
                          <span>Copier lien</span>
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            void openInvitationQR(inv.token, inv.guestName)
                          }
                          className="inline-flex items-center gap-1.5 border border-brass/50 bg-stone/60 px-3 py-1.5 font-mono text-[10px] uppercase text-brass-deep hover:bg-brass hover:text-indigo-night"
                        >
                          <QrCode className="h-3 w-3" />
                          <span>QR Code</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* RSVP Table + CSV Export */}
              <div className="border border-ink/12 bg-paper p-6 sm:p-8">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div>
                    <h2 className="font-display text-3xl font-light text-ink">
                      Confirmations RSVP ({data.rsvps.length})
                    </h2>
                    <p className="text-xs text-ink-muted">
                      Total estimé présent : {totalHeadcount} personne(s)
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <input
                      type="search"
                      value={rsvpSearch}
                      onChange={(e) => setRsvpSearch(e.target.value)}
                      placeholder="Rechercher un invité..."
                      className="border border-ink/20 px-3 py-2 text-xs"
                    />
                    <button
                      type="button"
                      onClick={handleExportRsvpCSV}
                      className="inline-flex items-center gap-1.5 bg-indigo-night px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-paper hover:bg-brass-deep"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>Exporter CSV</span>
                    </button>
                  </div>
                </div>

                <div className="mt-5 overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-ink/15 font-mono text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                      <tr>
                        <th className="py-3 pr-4">Invité</th>
                        <th className="py-3 pr-4">Statut</th>
                        <th className="py-3 pr-4">Accomp.</th>
                        <th className="py-3 pr-4">Cérémonies</th>
                        <th className="py-3">Note / Message</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-ink/10">
                      {filteredRsvps.map((r) => (
                        <tr key={r.id}>
                          <td className="py-3.5 pr-4">
                            <p className="font-medium text-ink">{r.guestName}</p>
                            <p className="text-[11px] text-ink-muted">
                              {r.emailOrPhone}
                            </p>
                          </td>
                          <td className="py-3.5 pr-4">
                            <span
                              className={`px-2 py-0.5 font-mono text-[10px] uppercase ${
                                r.attending === "yes"
                                  ? "bg-sage/15 text-sage"
                                  : "bg-garnet/15 text-garnet"
                              }`}
                            >
                              {r.attending === "yes" ? "Présent" : "Absent"}
                            </span>
                          </td>
                          <td className="py-3.5 pr-4">+{r.companionsCount}</td>
                          <td className="py-3.5 pr-4">
                            {r.ceremonySlugs.join(", ") || "—"}
                          </td>
                          <td className="py-3.5 text-ink-muted">
                            {r.messageToCouple || r.dietaryOrNote || "—"}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ==================== MODERATION QUEUES ==================== */}
          {tab === "moderation" && (
            <div className="space-y-8">
              {/* Guestbook Moderation */}
              <div className="border border-ink/12 bg-paper p-6 sm:p-8">
                <h1 className="font-display text-3xl font-light text-ink">
                  Modération du Livre d&apos;Or ({data.guestbook.length})
                </h1>
                <div className="mt-5 space-y-4">
                  {data.guestbook.map((g) => (
                    <div
                      key={g.id}
                      className="flex flex-col justify-between gap-4 border border-ink/12 bg-stone/30 p-5 sm:flex-row sm:items-start"
                    >
                      <div className="max-w-xl">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-display text-xl text-ink">
                            {g.authorName}
                          </span>
                          <span
                            className={`px-2 py-0.5 font-mono text-[9.5px] uppercase ${
                              g.moderationStatus === "approved"
                                ? "bg-sage/15 text-sage"
                                : g.moderationStatus === "pending"
                                  ? "bg-brass/25 text-brass-deep"
                                  : "bg-ink/10 text-ink-muted"
                            }`}
                          >
                            {g.moderationStatus === "approved"
                              ? "Publié"
                              : g.moderationStatus === "pending"
                                ? "En attente"
                                : "Masqué"}
                          </span>
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                          « {g.message} »
                        </p>
                      </div>

                      <div className="flex shrink-0 flex-wrap gap-2">
                        {g.moderationStatus !== "approved" && (
                          <button
                            type="button"
                            onClick={() => {
                              moderateGuestbookEntry(g.id, "approved");
                              notify("Message validé et publié dans le Livre d'Or.");
                            }}
                            className="inline-flex items-center gap-1 bg-sage px-3 py-1.5 font-mono text-[10px] uppercase text-paper"
                          >
                            <Check className="h-3.5 w-3.5" />
                            <span>Valider</span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() =>
                            moderateGuestbookEntry(
                              g.id,
                              g.moderationStatus,
                              !g.featured
                            )
                          }
                          className={`border px-2.5 py-1.5 font-mono text-[10px] uppercase ${
                            g.featured
                              ? "border-brass bg-brass/20 text-brass-deep"
                              : "border-ink/20 text-ink-muted"
                          }`}
                        >
                          {g.featured ? "En vedette ★" : "Vedette"}
                        </button>
                        {g.moderationStatus !== "hidden" && (
                          <button
                            type="button"
                            onClick={() =>
                              moderateGuestbookEntry(g.id, "hidden")
                            }
                            className="border border-ink/20 px-2.5 py-1.5 font-mono text-[10px] uppercase text-ink-muted"
                          >
                            Masquer
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => deleteGuestbookEntry(g.id)}
                          aria-label="Supprimer le message"
                          className="border border-garnet/30 px-2 py-1.5 text-garnet"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Guest Media Contributions Moderation */}
              <div className="border border-ink/12 bg-paper p-6 sm:p-8">
                <h2 className="font-display text-3xl font-light text-ink">
                  Contributions photographiques des invités (
                  {data.contributions.length})
                </h2>
                <p className="mt-1 text-xs text-ink-muted">
                  Valider une photo l&apos;ajoute automatiquement à la galerie
                  du chapitre associé.
                </p>

                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {data.contributions.map((c) => (
                    <div
                      key={c.id}
                      className="flex flex-col border border-ink/12 bg-stone/30"
                    >
                      <div className="relative aspect-[16/10] w-full bg-stone">
                        <Image
                          src={c.previewUrl}
                          alt={c.fileName}
                          fill
                          sizes="400px"
                          className="object-cover"
                        />
                        <span className="absolute left-2 top-2 bg-indigo-night/85 px-2.5 py-0.5 font-mono text-[9.5px] uppercase text-brass-glow">
                          {c.moderationStatus === "approved"
                            ? "Publié en galerie"
                            : c.moderationStatus === "pending"
                              ? "En attente"
                              : "Refusé / Masqué"}
                        </span>
                      </div>
                      <div className="p-4">
                        <p className="font-display text-xl text-ink">
                          {c.authorName}
                        </p>
                        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                          {c.chapterSlug} · {c.fileName}
                        </p>
                        {c.caption && (
                          <p className="mt-2 text-xs text-ink-muted">
                            {c.caption}
                          </p>
                        )}
                        <div className="mt-4 flex gap-2">
                          {c.moderationStatus !== "approved" && (
                            <button
                              type="button"
                              onClick={() => {
                                moderateContribution(c.id, "approved");
                                notify(
                                  "Photo validée et ajoutée à la galerie publique !"
                                );
                              }}
                              className="bg-sage px-3.5 py-1.5 font-mono text-[10px] uppercase text-paper"
                            >
                              Valider &amp; Publier
                            </button>
                          )}
                          {c.moderationStatus !== "hidden" && (
                            <button
                              type="button"
                              onClick={() =>
                                moderateContribution(c.id, "hidden")
                              }
                              className="border border-ink/20 px-3 py-1.5 font-mono text-[10px] uppercase text-ink-muted"
                            >
                              Masquer
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* QR Code Modal for Individual Guest Invitations */}
      {qrModal && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setQrModal(null)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-indigo-night/85 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm border border-brass/50 bg-paper p-7 text-center text-ink"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-brass-deep">
              Invitation QR Code
            </p>
            <h3 className="mt-2 font-display text-2xl">{qrModal.guestName}</h3>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={qrModal.qrDataUrl}
              alt={`QR Code pour ${qrModal.guestName}`}
              className="mx-auto my-5 h-52 w-52 border border-ink/15"
            />
            <p className="break-all font-mono text-[10px] text-ink-muted">
              {qrModal.url}
            </p>
            <div className="mt-5 flex justify-center gap-3">
              <a
                href={qrModal.qrDataUrl}
                download={`invitation-${qrModal.guestName.toLowerCase().replace(/\s+/g, "-")}.png`}
                className="bg-indigo-night px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-paper"
              >
                Télécharger PNG
              </a>
              <button
                type="button"
                onClick={() => setQrModal(null)}
                className="border border-ink/20 px-4 py-2 font-mono text-[10px] uppercase"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
