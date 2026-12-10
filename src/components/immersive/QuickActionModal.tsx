"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  Pause,
  Play,
  X,
} from "lucide-react";
import { useWeddingStore } from "@/components/providers/WeddingStoreProvider";
import type { MediaItem } from "@/types/wedding";

export type InlineModalType = null | "guestbook" | "cinema1" | "cinema2" | "cinema3";

interface ImmersiveModalsProps {
  lightboxPhoto: MediaItem | null;
  allPhotos: MediaItem[];
  onCloseLightbox: () => void;
  onSelectLightboxPhoto: (photo: MediaItem) => void;
  activeModal: InlineModalType;
  onCloseModal: () => void;
}

export function ImmersiveModals({
  lightboxPhoto,
  allPhotos,
  onCloseLightbox,
  onSelectLightboxPhoto,
  activeModal,
  onCloseModal,
}: ImmersiveModalsProps) {
  const { visitorName, pauseSound, addGuestbookEntry } = useWeddingStore();

  const [slideshow, setSlideshow] = useState(false);

  // Quick Guestbook states (Name + Message only)
  const [gbName, setGbName] = useState("");
  const [gbMsg, setGbMsg] = useState("");
  const [gbDone, setGbDone] = useState(false);

  const currentIdx = lightboxPhoto
    ? allPhotos.findIndex((p) => p.id === lightboxPhoto.id)
    : -1;

  const goNext = () => {
    if (allPhotos.length === 0 || currentIdx < 0) return;
    onSelectLightboxPhoto(allPhotos[(currentIdx + 1) % allPhotos.length]);
  };

  const goPrev = () => {
    if (allPhotos.length === 0 || currentIdx < 0) return;
    onSelectLightboxPhoto(
      allPhotos[(currentIdx - 1 + allPhotos.length) % allPhotos.length]
    );
  };

  // Keyboard navigation
  useEffect(() => {
    if (!lightboxPhoto && !activeModal) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onCloseLightbox();
        onCloseModal();
        setSlideshow(false);
      } else if (lightboxPhoto && e.key === "ArrowRight") {
        if (allPhotos.length > 0 && currentIdx >= 0) {
          onSelectLightboxPhoto(allPhotos[(currentIdx + 1) % allPhotos.length]);
        }
      } else if (lightboxPhoto && e.key === "ArrowLeft") {
        if (allPhotos.length > 0 && currentIdx >= 0) {
          onSelectLightboxPhoto(
            allPhotos[(currentIdx - 1 + allPhotos.length) % allPhotos.length]
          );
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [
    lightboxPhoto,
    activeModal,
    allPhotos,
    currentIdx,
    onCloseLightbox,
    onCloseModal,
    onSelectLightboxPhoto,
  ]);

  // Diaporama timer
  useEffect(() => {
    if (!slideshow || !lightboxPhoto || allPhotos.length === 0) return;
    const id = window.setInterval(() => {
      if (currentIdx >= 0) {
        onSelectLightboxPhoto(allPhotos[(currentIdx + 1) % allPhotos.length]);
      }
    }, 3800);
    return () => window.clearInterval(id);
  }, [slideshow, lightboxPhoto, allPhotos, currentIdx, onSelectLightboxPhoto]);

  return (
    <>
      {/* ===================================================================
          FULLSCREEN CINEMA LIGHTBOX
         =================================================================== */}
      <AnimatePresence>
        {lightboxPhoto && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={lightboxPhoto.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              onCloseLightbox();
              setSlideshow(false);
            }}
            className="fixed inset-0 z-[110] flex flex-col justify-between bg-bordeaux-nuit/96 p-4 text-blanc backdrop-blur-lg sm:p-8"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex items-center justify-between gap-4"
            >
              <span className="text-xs uppercase tracking-[0.22em] text-champagne-clair">
                Daba &amp; Daniel
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSlideshow((s) => !s)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-blanc/25 px-3.5 py-1.5 text-xs text-blanc hover:border-champagne-clair hover:text-champagne-clair"
                >
                  {slideshow ? (
                    <>
                      <Pause className="h-3.5 w-3.5" />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5" />
                      <span>Diaporama</span>
                    </>
                  )}
                </button>
                {lightboxPhoto.allowDownload && (
                  <a
                    href={lightboxPhoto.src}
                    download
                    className="inline-flex items-center gap-1.5 rounded-full border border-champagne-clair/50 px-3.5 py-1.5 text-xs text-champagne-clair hover:bg-champagne-clair hover:text-bordeaux-nuit"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Enregistrer</span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => {
                    onCloseLightbox();
                    setSlideshow(false);
                  }}
                  aria-label="Fermer"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-blanc/25 text-blanc hover:border-champagne-clair hover:text-champagne-clair"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div
              onClick={(e) => e.stopPropagation()}
              className="relative my-4 flex flex-1 items-center justify-center"
            >
              <button
                type="button"
                onClick={goPrev}
                aria-label="Précédente"
                className="absolute left-0 z-20 flex h-12 w-12 items-center justify-center rounded-full border border-blanc/25 bg-bordeaux-nuit/75 text-blanc hover:border-champagne-clair hover:text-champagne-clair"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <div className="relative h-full max-h-[72vh] w-full max-w-5xl">
                <Image
                  src={lightboxPhoto.src}
                  alt={lightboxPhoto.title}
                  fill
                  sizes="95vw"
                  className="object-contain"
                />
              </div>

              <button
                type="button"
                onClick={goNext}
                aria-label="Suivante"
                className="absolute right-0 z-20 flex h-12 w-12 items-center justify-center rounded-full border border-blanc/25 bg-bordeaux-nuit/75 text-blanc hover:border-champagne-clair hover:text-champagne-clair"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="text-center">
              <p className="font-display text-2xl italic text-blanc sm:text-3xl">
                {lightboxPhoto.title}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ===================================================================
          INLINE QUICK MODALS (LIVRE D'OR · CINÉMA)
         =================================================================== */}
      <AnimatePresence>
        {activeModal && (
          <motion.div
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onCloseModal}
            className="fixed inset-0 z-[105] flex items-center justify-center bg-bordeaux-nuit/85 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="on-light relative max-h-[90svh] w-full max-w-xl overflow-y-auto rounded-[2rem] bg-ivoire p-7 text-encre shadow-[0_32px_90px_rgba(0,0,0,0.55)] sm:p-10"
            >
              <button
                type="button"
                onClick={onCloseModal}
                aria-label="Fermer"
                className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-bordeaux/20 text-bordeaux hover:bg-bordeaux hover:text-blanc"
              >
                <X className="h-4 w-4" />
              </button>

              {/* ---- GUESTBOOK MODAL (NAME + MESSAGE ONLY) ---- */}
              {activeModal === "guestbook" && (
                <div>
                  <p className="script text-3xl text-bordeaux">
                    Livre d&apos;or
                  </p>
                  <h2 className="t-2 mt-1 text-encre">
                    Un mot pour Daba &amp; Daniel
                  </h2>

                  {gbDone ? (
                    <div className="py-8 text-center">
                      <CheckCircle2 className="mx-auto h-10 w-10 text-bordeaux" />
                      <p className="mt-4 font-display text-3xl text-encre">
                        Merci pour votre souhait
                      </p>
                      <p className="mt-2 text-xs text-brun">
                        Votre message a bien été transmis aux mariés.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setGbDone(false);
                          onCloseModal();
                        }}
                        className="btn btn-primary mt-6 text-sm"
                      >
                        Fermer
                      </button>
                    </div>
                  ) : (
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        const name = (gbName || visitorName).trim();
                        if (!name || !gbMsg.trim()) return;
                        addGuestbookEntry({
                          authorName: name,
                          relationLabel: "",
                          category: "benediction",
                          message: gbMsg.trim(),
                        });
                        setGbMsg("");
                        setGbDone(true);
                      }}
                      className="mt-6 space-y-4"
                    >
                      <input
                        type="text"
                        required
                        value={gbName || visitorName}
                        onChange={(e) => setGbName(e.target.value)}
                        placeholder="Votre nom *"
                        className="w-full rounded-xl border border-bordeaux/15 bg-blanc px-4 py-3 text-sm outline-none focus:border-bordeaux"
                      />
                      <textarea
                        rows={4}
                        required
                        value={gbMsg}
                        onChange={(e) => setGbMsg(e.target.value)}
                        placeholder="Votre message pour Daba et Daniel..."
                        className="w-full rounded-xl border border-bordeaux/15 bg-blanc px-4 py-3 text-sm outline-none focus:border-bordeaux"
                      />
                      <div className="flex items-center justify-between pt-1">
                        <Link
                          href="/livre-dor"
                          onClick={onCloseModal}
                          className="text-xs text-taupe underline underline-offset-4 hover:text-bordeaux"
                        >
                          Page Livre d&apos;or →
                        </Link>
                        <button type="submit" className="btn btn-primary text-sm">
                          Envoyer mon souhait
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              )}

              {/* ---- REAL MAIRIE VIDEO CINEMA MODAL ---- */}
              {(activeModal === "cinema1" ||
                activeModal === "cinema2" ||
                activeModal === "cinema3") && (
                <div>
                  <p className="script text-3xl text-bordeaux">
                    Souvenir filmé · Mairie
                  </p>
                  <h2 className="t-2 mt-1 text-encre">
                    {activeModal === "cinema1"
                      ? "Mariage Civil — Film I"
                      : activeModal === "cinema2"
                        ? "Mariage Civil — Film II"
                        : "Mariage Civil — Film III"}
                  </h2>
                  <div className="relative mt-5 aspect-video w-full overflow-hidden rounded-2xl bg-bordeaux-nuit">
                    <video
                      src={
                        activeModal === "cinema1"
                          ? "/media/mairie/video1mairie.mp4"
                          : activeModal === "cinema2"
                            ? "/media/mairie/video2mairie.mp4"
                            : "/media/video-officielle.mp4"
                      }
                      poster={
                        activeModal === "cinema1"
                          ? "/media/mairie/mairie-37.jpg"
                          : activeModal === "cinema2"
                            ? "/media/mairie/mairie-55.jpg"
                            : "/media/mairie/mairie-12.jpg"
                      }
                      controls
                      autoPlay
                      playsInline
                      onPlay={() => pauseSound()}
                      className="size-full bg-black object-contain"
                    />
                  </div>
                  <div className="mt-5 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={onCloseModal}
                      className="text-xs text-taupe underline underline-offset-4 hover:text-bordeaux"
                    >
                      Fermer la projection
                    </button>
                    <Link
                      href="/films"
                      onClick={onCloseModal}
                      className="btn btn-primary text-sm"
                    >
                      Salle de cinéma →
                    </Link>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
