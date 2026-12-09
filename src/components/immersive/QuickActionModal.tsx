"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  Camera,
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

export type InlineModalType =
  | null
  | "guestbook"
  | "photos"
  | "cinema1"
  | "cinema2";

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
  const {
    data,
    visitorName,
    pauseSound,
    addGuestbookEntry,
    addMediaContribution,
  } = useWeddingStore();

  const [slideshow, setSlideshow] = useState(false);

  // Quick Guestbook states
  const [gbName, setGbName] = useState("");
  const [gbMsg, setGbMsg] = useState("");
  const [gbDone, setGbDone] = useState(false);

  // Quick Photo Upload states
  const [photoAuthor, setPhotoAuthor] = useState("");
  const [photoChapter, setPhotoChapter] = useState("la-reception");
  const [photoDone, setPhotoDone] = useState(false);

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
              <span className="text-xs tracking-[0.22em] text-champagne-clair">
                {currentIdx >= 0
                  ? `${String(currentIdx + 1).padStart(2, "0")} / ${String(allPhotos.length).padStart(2, "0")}`
                  : ""}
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
          INLINE QUICK MODALS (RSVP · LIVRE D'OR · PHOTOS INVITÉS · CINÉMA)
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
              className="relative max-h-[90svh] w-full max-w-xl overflow-y-auto rounded-[2rem] bg-ivoire p-7 text-encre shadow-[0_32px_90px_rgba(0,0,0,0.55)] sm:p-10"
            >
              <button
                type="button"
                onClick={onCloseModal}
                aria-label="Fermer"
                className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-bordeaux/20 text-bordeaux hover:bg-bordeaux hover:text-blanc"
              >
                <X className="h-4 w-4" />
              </button>

              {/* ---- GUESTBOOK MODAL ---- */}
              {activeModal === "guestbook" && (
                <div>
                  <p className="script text-3xl text-bordeaux">Livre d&apos;or</p>
                  <h2 className="t-2 mt-1 text-encre">Un mot pour Daba &amp; Daniel</h2>

                  {gbDone ? (
                    <div className="py-8 text-center">
                      <CheckCircle2 className="mx-auto h-10 w-10 text-sage" />
                      <p className="mt-4 font-display text-3xl text-encre">
                        Mot transmis aux mariés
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
                          relationLabel: "Proche",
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
                        placeholder="Votre signature *"
                        className="w-full rounded-xl border border-bordeaux/15 bg-blanc px-4 py-3 text-sm outline-none focus:border-bordeaux"
                      />
                      <textarea
                        rows={4}
                        required
                        value={gbMsg}
                        onChange={(e) => setGbMsg(e.target.value)}
                        placeholder="Votre bénédiction ou souvenir..."
                        className="w-full rounded-xl border border-bordeaux/15 bg-blanc px-4 py-3 text-sm outline-none focus:border-bordeaux"
                      />
                      <div className="flex items-center justify-between pt-1">
                        <Link
                          href="/livre-dor"
                          onClick={onCloseModal}
                          className="text-xs text-taupe underline underline-offset-4 hover:text-bordeaux"
                        >
                          Lire le livre d&apos;or →
                        </Link>
                        <button type="submit" className="btn btn-primary text-sm">
                          Déposer mon mot
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              )}

              {/* ---- GUEST PHOTOS MODAL ---- */}
              {activeModal === "photos" && (
                <div>
                  <p className="script text-3xl text-bordeaux">Vos clichés</p>
                  <h2 className="t-2 mt-1 text-encre">Partager un souvenir</h2>

                  {photoDone ? (
                    <div className="py-8 text-center">
                      <CheckCircle2 className="mx-auto h-10 w-10 text-sage" />
                      <p className="mt-4 font-display text-3xl text-encre">
                        Photo envoyée en modération
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setPhotoDone(false);
                          onCloseModal();
                        }}
                        className="btn btn-primary mt-6 text-sm"
                      >
                        Revenir au site
                      </button>
                    </div>
                  ) : (
                    <div className="mt-6 space-y-4">
                      <input
                        type="text"
                        value={photoAuthor || visitorName}
                        onChange={(e) => setPhotoAuthor(e.target.value)}
                        placeholder="Votre prénom"
                        className="w-full rounded-xl border border-bordeaux/15 bg-blanc px-4 py-3 text-sm outline-none focus:border-bordeaux"
                      />
                      <select
                        value={photoChapter}
                        onChange={(e) => setPhotoChapter(e.target.value)}
                        className="w-full rounded-xl border border-bordeaux/15 bg-blanc px-4 py-3 text-sm outline-none focus:border-bordeaux"
                      >
                        {data.chapters
                          .filter((c) => c.status !== "draft")
                          .map((c) => (
                            <option key={c.id} value={c.slug}>
                              {c.romanNumeral}. {c.title}
                            </option>
                          ))}
                      </select>

                      <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-bordeaux/35 bg-blanc px-6 py-8 text-center transition hover:border-bordeaux">
                        <Camera className="h-6 w-6 text-bordeaux" />
                        <span className="mt-2 font-display text-xl text-encre">
                          Choisir vos photos
                        </span>
                        <input
                          type="file"
                          multiple
                          accept="image/*"
                          className="sr-only"
                          onChange={(e) => {
                            const files = Array.from(e.target.files ?? []);
                            if (files.length === 0) return;
                            files.slice(0, 4).forEach((file) => {
                              const reader = new FileReader();
                              reader.onload = () => {
                                addMediaContribution({
                                  authorName:
                                    (photoAuthor || visitorName).trim() ||
                                    "Invité",
                                  chapterSlug: photoChapter,
                                  mediaType: "photo",
                                  fileName: file.name,
                                  previewUrl:
                                    typeof reader.result === "string"
                                      ? reader.result
                                      : "/media/mairie/mairie-37.jpg",
                                });
                              };
                              reader.readAsDataURL(file);
                            });
                            setPhotoDone(true);
                          }}
                        />
                      </label>

                      <div className="text-right">
                        <Link
                          href="/souvenirs-invites"
                          onClick={onCloseModal}
                          className="text-xs text-taupe underline underline-offset-4 hover:text-bordeaux"
                        >
                          QR Code de table &amp; vidéos →
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* ---- REAL MAIRIE VIDEO CINEMA MODAL ---- */}
              {(activeModal === "cinema1" || activeModal === "cinema2") && (
                <div>
                  <p className="script text-3xl text-bordeaux">
                    Souvenir filmé · Mairie
                  </p>
                  <h2 className="t-2 mt-1 text-encre">
                    {activeModal === "cinema1"
                      ? "Mariage Civil — Film I"
                      : "Mariage Civil — Film II"}
                  </h2>
                  <div className="relative mt-5 aspect-video w-full overflow-hidden rounded-2xl bg-bordeaux-nuit">
                    <video
                      src={
                        activeModal === "cinema1"
                          ? "/media/mairie/video1mairie.mp4"
                          : "/media/mairie/video2mairie.mp4"
                      }
                      poster={
                        activeModal === "cinema1"
                          ? "/media/mairie/mairie-37.jpg"
                          : "/media/mairie/mairie-55.jpg"
                      }
                      controls
                      autoPlay
                      playsInline
                      onPlay={() => pauseSound()}
                      className="size-full object-contain bg-black"
                    />
                  </div>
                  <div className="mt-5 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => {
                        /* Switch between the two real videos via /films or close */
                        onCloseModal();
                      }}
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
