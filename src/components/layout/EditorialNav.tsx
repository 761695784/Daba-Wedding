"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  Lock,
  MailOpen,
  Menu,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { Monogram } from "@/components/brand/Monogram";
import { useWeddingStore } from "@/components/providers/WeddingStoreProvider";
import { SITE_MODE_META } from "@/lib/data/repository";

interface NavIndexItem {
  num: string;
  label: string;
  subtitle: string;
  href: string;
  previewImage: string;
}

const INDEX_ITEMS: NavIndexItem[] = [
  {
    num: "00",
    label: "L'Écrin — Accueil",
    subtitle: "Ouverture cinématique et voyage interactif",
    href: "/",
    previewImage: "/media/mairie/mairie-37.jpg",
  },
  {
    num: "01",
    label: "L'Invitation Scellée",
    subtitle: "Enveloppe tactile 3D & lien personnel",
    href: "/invitation",
    previewImage: "/media/affiche-mariage.jpeg",
  },
  {
    num: "02",
    label: "Notre Histoire & Deux Regards",
    subtitle: "Chronique du couple et confidences en miroir",
    href: "/histoire",
    previewImage: "/media/mairie/mairie-12.jpg",
  },
  {
    num: "03",
    label: "Les Chapitres du Mariage",
    subtitle: "La Dot · Mairie · Église · Réception",
    href: "/chapitres",
    previewImage: "/media/dote/dote-02.jpg",
  },
  {
    num: "04",
    label: "Galeries Photographiques",
    subtitle: "Albums officiels (Dot & Mairie) et diaporama",
    href: "/galeries",
    previewImage: "/media/mairie/mairie-14.jpg",
  },
  {
    num: "05",
    label: "Salle de Cinéma & Films",
    subtitle: "Vidéos de la mairie & futurs films",
    href: "/films",
    previewImage: "/media/mairie/mairie-55.jpg",
  },
  {
    num: "06",
    label: "Le Programme & Dakar",
    subtitle: "Église Universelle Parcelles & Notre Dame du Liban",
    href: "/programme",
    previewImage: "/media/affiche-mariage.jpeg",
  },
  {
    num: "07",
    label: "Le Livre d'Or",
    subtitle: "Bénédictions, mots tendres & souvenirs",
    href: "/livre-dor",
    previewImage: "/media/mairie/mairie-03.jpg",
  },
  {
    num: "08",
    label: "Souvenirs des Invités",
    subtitle: "Déposez vos photos & QR Code de table",
    href: "/souvenirs-invites",
    previewImage: "/media/mairie/mairie-42.jpg",
  },
  {
    num: "09",
    label: "Remerciements & Lettres d'Avenir",
    subtitle: "Gratitude des mariés & capsules temporelles",
    href: "/remerciements",
    previewImage: "/media/mairie/mairie-01.jpg",
  },
];

export function EditorialNav() {
  const pathname = usePathname();
  const { data, isHydrated, soundActive, toggleSound, visitorName } =
    useWeddingStore();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredPreview, setHoveredPreview] = useState<string>(
    INDEX_ITEMS[0].previewImage
  );

  const isDarkHeroRoute =
    pathname === "/" ||
    pathname === "/invitation" ||
    pathname.startsWith("/invitation/") ||
    pathname === "/films" ||
    pathname === "/lettres-avenir" ||
    pathname.startsWith("/chapitres/");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const onDark = isDarkHeroRoute && !scrolled && !menuOpen;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-bordeaux/10 bg-blanc/92 py-3 shadow-[0_8px_32px_rgba(59,11,19,0.06)] backdrop-blur-md"
            : onDark
              ? "bg-gradient-to-b from-bordeaux-nuit/75 to-transparent py-5"
              : "border-b border-bordeaux/8 bg-blanc/90 py-4 backdrop-blur-md"
        }`}
      >
        <div className="shell flex items-center justify-between gap-2.5 sm:gap-4">
          {/* Maison Wordmark + Monogram (Never wraps on mobile) */}
          <Link
            href="/"
            className="group flex min-w-0 items-center gap-2.5 sm:gap-3"
            aria-label="Accueil Daba Diarra et Daniel Dione"
          >
            <Monogram
              tone={onDark ? "brass" : "bordeaux"}
              size={34}
              className="shrink-0 transition-transform duration-500 group-hover:scale-105 sm:h-[38px] sm:w-[38px]"
            />
            <div className="flex min-w-0 flex-col leading-none">
              <span
                className={`whitespace-nowrap font-display text-base font-medium tracking-[0.01em] transition-colors sm:text-xl ${
                  onDark ? "text-blanc" : "text-bordeaux-nuit"
                }`}
              >
                Daba <em className="italic text-champagne">&amp;</em> Daniel
              </span>
              <span
                className={`mt-1 hidden max-w-[170px] truncate text-[10px] tracking-[0.18em] uppercase sm:block ${
                  onDark ? "text-champagne-clair/80" : "text-taupe"
                }`}
              >
                {isHydrated && visitorName
                  ? `Pour ${visitorName}`
                  : "16 Janvier 2027 · Dakar"}
              </span>
            </div>
          </Link>

          {/* Clean Floating Anchors to the Seamless One-Page Acts */}
          <nav
            aria-label="Navigation principale"
            className="hidden items-center gap-6 lg:flex"
          >
            {[
              { href: "/#histoire", label: "Histoire" },
              { href: "/#chapitre-dot", label: "La Dot" },
              { href: "/#chapitre-civil", label: "Mairie" },
              { href: "/galeries", label: "Galerie" },
              { href: "/#chapitre-eglise", label: "Église" },
              { href: "/#chapitre-reception", label: "Réception" },
              { href: "/#invitation-3d", label: "Invitation" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`py-1 text-[0.9rem] font-normal tracking-[0.02em] transition-colors ${
                  onDark
                    ? "text-blanc/88 hover:text-champagne-clair"
                    : "text-brun hover:text-bordeaux"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right Actions: Replay + Sound + Couture Pill CTA + Menu */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            {pathname === "/" && (
              <button
                type="button"
                onClick={() =>
                  window.dispatchEvent(new Event("dd-replay-envelope"))
                }
                aria-label="Rejouer l'ouverture de l'enveloppe"
                title="Rejouer l'ouverture du sceau"
                className={`flex h-9 w-9 items-center justify-center rounded-full border transition sm:h-10 sm:w-10 ${
                  onDark
                    ? "border-blanc/28 bg-bordeaux-nuit/35 text-blanc/90 backdrop-blur-sm hover:border-champagne-clair hover:text-champagne-clair"
                    : "border-bordeaux/20 text-bordeaux hover:border-bordeaux hover:bg-bordeaux/5"
                }`}
              >
                <MailOpen className="h-4 w-4" strokeWidth={1.5} />
              </button>
            )}

            <button
              type="button"
              onClick={toggleSound}
              aria-label={
                soundActive
                  ? "Couper l'ambiance musicale"
                  : "Activer l'ambiance musicale"
              }
              title={
                soundActive
                  ? "Ambiance musicale active"
                  : "Activer l'ambiance musicale douce"
              }
              className={`relative flex h-9 w-9 items-center justify-center rounded-full border transition sm:h-10 sm:w-10 ${
                onDark
                  ? soundActive
                    ? "border-champagne-clair bg-champagne-clair/20 text-champagne-clair backdrop-blur-sm"
                    : "border-blanc/28 bg-bordeaux-nuit/35 text-blanc/90 backdrop-blur-sm hover:border-champagne-clair hover:text-champagne-clair"
                  : soundActive
                    ? "border-bordeaux bg-bordeaux/10 text-bordeaux"
                    : "border-bordeaux/20 text-bordeaux hover:border-bordeaux hover:bg-bordeaux/5"
              }`}
            >
              {soundActive ? (
                <>
                  <Volume2 className="h-4 w-4" strokeWidth={1.5} />
                  <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 animate-pulse rounded-full bg-champagne" />
                </>
              ) : (
                <VolumeX className="h-4 w-4" strokeWidth={1.5} />
              )}
            </button>

            <Link
              href="/galeries"
              className={`hidden rounded-full px-5 py-2 text-sm font-medium transition md:inline-flex ${
                onDark
                  ? "bg-blanc text-bordeaux hover:bg-ivoire"
                  : "bg-bordeaux text-blanc hover:bg-[#6a101d]"
              }`}
            >
              Galerie
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="sommaire-overlay"
              className={`inline-flex h-9 items-center gap-1.5 rounded-full border px-3.5 text-[11px] font-medium tracking-[0.1em] uppercase transition sm:h-10 sm:px-4 sm:text-xs ${
                onDark
                  ? "border-champagne-clair/45 bg-bordeaux-nuit/50 text-champagne-clair backdrop-blur-sm hover:bg-champagne-clair/15"
                  : "border-bordeaux/20 bg-ivoire text-bordeaux hover:border-bordeaux"
              }`}
            >
              <span>Menu</span>
              <Menu className="h-3.5 w-3.5 sm:h-4 sm:w-4" strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Velvet Bordeaux Maison Index */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="sommaire-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Sommaire de l'expérience de mariage"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[90] overflow-y-auto bg-maison-nuit text-blanc"
          >
            <div className="shell flex min-h-full flex-col py-6">
              <div className="flex items-center justify-between border-b border-blanc/12 pb-5">
                <div className="flex items-center gap-3">
                  <Monogram tone="brass" size={40} />
                  <div>
                    <p className="script text-2xl text-champagne-clair">
                      Daba &amp; Daniel
                    </p>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-blanc/60">
                      {SITE_MODE_META[data.settings.mode].shortLabel}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Fermer le menu"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-blanc/25 text-blanc transition hover:border-champagne-clair hover:text-champagne-clair"
                >
                  <X className="h-5 w-5" strokeWidth={1.5} />
                </button>
              </div>

              <div className="grid flex-1 grid-cols-1 gap-10 py-8 lg:grid-cols-12 lg:py-12">
                <div className="lg:col-span-7">
                  <ul className="divide-y divide-blanc/10">
                    {INDEX_ITEMS.map((item) => {
                      const active = pathname === item.href;
                      return (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            onClick={() => setMenuOpen(false)}
                            onMouseEnter={() =>
                              setHoveredPreview(item.previewImage)
                            }
                            onFocus={() => setHoveredPreview(item.previewImage)}
                            className="group flex items-baseline justify-between gap-4 py-3.5 transition"
                          >
                            <div className="flex items-baseline gap-5">
                              <span className="text-xs tracking-[0.2em] text-champagne-clair/70">
                                {item.num}
                              </span>
                              <div>
                                <span
                                  className={`block font-display text-2xl font-normal transition sm:text-3xl ${
                                    active
                                      ? "italic text-champagne-clair"
                                      : "text-blanc group-hover:translate-x-2 group-hover:text-champagne-clair"
                                  }`}
                                >
                                  {item.label}
                                </span>
                                <span className="mt-0.5 block text-xs text-blanc/55">
                                  {item.subtitle}
                                </span>
                              </div>
                            </div>
                            <span className="text-sm text-blanc/40 transition group-hover:translate-x-1 group-hover:text-champagne-clair">
                              →
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <div className="flex flex-col justify-between gap-8 lg:col-span-5 lg:pl-10">
                  <div className="hidden lg:block">
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-[0_24px_60px_rgba(0,0,0,0.4)]">
                      <Image
                        src={hoveredPreview}
                        alt="Aperçu officiel Daba et Daniel"
                        fill
                        sizes="40vw"
                        className="object-cover object-top transition-all duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-bordeaux-nuit/75 via-transparent to-transparent" />
                      <span className="absolute bottom-4 left-4 rounded-full bg-bordeaux-nuit/75 px-3 py-1 text-[10.5px] tracking-[0.14em] uppercase text-champagne-clair backdrop-blur-sm">
                        Daba Diarra &amp; Daniel Dione
                      </span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <Link
                      href="/lettres-avenir"
                      onClick={() => setMenuOpen(false)}
                      className="inline-flex items-center gap-3 rounded-full border border-blanc/18 bg-blanc/5 px-5 py-3 text-xs text-blanc/85 transition hover:border-champagne-clair hover:text-champagne-clair"
                    >
                      <Lock className="h-4 w-4 text-champagne-clair" />
                      <span>Lettres pour l&apos;avenir</span>
                    </Link>
                    <p className="text-xs leading-relaxed text-blanc/55">
                      Daba Diarra &amp; Daniel Dione · Samedi 16 janvier 2027 ·
                      Église Universelle Parcelles &amp; Notre Dame du Liban
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
