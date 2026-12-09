"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import QRCode from "qrcode";
import {
  Camera,
  CheckCircle2,
  Film,
  QrCode,
  ShieldCheck,
  Upload,
} from "lucide-react";
import { Monogram } from "@/components/brand/Monogram";
import { useWeddingStore } from "@/components/providers/WeddingStoreProvider";

const MAX_PHOTO_MB = 15;
const MAX_VIDEO_MB = 40;

export function GuestContributionsExperience() {
  const { data, addMediaContribution } = useWeddingStore();
  const ceremonies = data.chapters.filter((c) => c.status !== "draft");

  const [authorName, setAuthorName] = useState("");
  const [chapterSlug, setChapterSlug] = useState(
    ceremonies[0]?.slug ?? "la-reception"
  );
  const [caption, setCaption] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [consentChecked, setConsentChecked] = useState(false);
  const [progress, setProgress] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [doneCount, setDoneCount] = useState<number | null>(null);
  const [qrDataUrl, setQrDataUrl] = useState<string | null>(null);

  useEffect(() => {
    const targetUrl =
      typeof window !== "undefined"
        ? `${window.location.origin}/souvenirs-invites`
        : "https://daba-et-daniel.majeliconnect.com/souvenirs-invites";

    QRCode.toDataURL(targetUrl, {
      width: 240,
      margin: 2,
      color: {
        dark: "#3B0B13",
        light: "#FBF7F0",
      },
    })
      .then((url) => setQrDataUrl(url))
      .catch(() => {
        // ignore
      });
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files ?? []);
    if (selected.length === 0) return;

    const valid: File[] = [];
    for (const f of selected) {
      const isImage = f.type.startsWith("image/");
      const isVideo = f.type.startsWith("video/");
      if (!isImage && !isVideo) {
        setError(`Format non supporté pour "${f.name}". Choisissez une photo ou une courte vidéo.`);
        return;
      }
      const limitBytes = (isVideo ? MAX_VIDEO_MB : MAX_PHOTO_MB) * 1024 * 1024;
      if (f.size > limitBytes) {
        setError(
          `"${f.name}" dépasse la limite autorisée (${isVideo ? MAX_VIDEO_MB : MAX_PHOTO_MB} Mo).`
        );
        return;
      }
      valid.push(f);
    }

    setError(null);
    setFiles(valid.slice(0, 8));
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!authorName.trim()) {
      setError("Veuillez indiquer votre nom.");
      return;
    }
    if (files.length === 0) {
      setError("Veuillez sélectionner au moins une photographie ou vidéo.");
      return;
    }
    if (!consentChecked) {
      setError(
        "Veuillez confirmer le respect de la vie privée des personnes présentes sur vos médias."
      );
      return;
    }

    setProgress(15);

    const readFileAsDataUrl = (file: File): Promise<string> =>
      new Promise((resolve) => {
        if (file.type.startsWith("video/")) {
          resolve("/images/demo/couple-dance.jpg");
          return;
        }
        const reader = new FileReader();
        reader.onload = () =>
          resolve(
            typeof reader.result === "string"
              ? reader.result
              : "/images/demo/detail-textile-indigo.jpg"
          );
        reader.onerror = () => resolve("/images/demo/detail-textile-indigo.jpg");
        reader.readAsDataURL(file);
      });

    for (let i = 0; i < files.length; i++) {
      const f = files[i];
      const previewUrl = await readFileAsDataUrl(f);
      addMediaContribution({
        authorName: authorName.trim(),
        chapterSlug,
        mediaType: f.type.startsWith("video/") ? "video" : "photo",
        fileName: f.name,
        previewUrl,
        caption: caption.trim() || undefined,
      });
      setProgress(Math.round(((i + 1) / files.length) * 100));
    }

    const total = files.length;
    window.setTimeout(() => {
      setDoneCount(total);
      setProgress(null);
      setFiles([]);
      setCaption("");
    }, 350);
  };

  return (
    <div className="min-h-screen bg-paper-grain pb-24 pt-28 sm:pt-36">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="max-w-3xl border-b border-ink/12 pb-10">
          <p className="font-mono text-[10.5px] uppercase tracking-[0.34em] text-brass-deep">
            Album participatif des proches
          </p>
          <h1 className="mt-4 font-display text-5xl font-light text-ink sm:text-7xl">
            Souvenirs des Invités
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
            Vous avez capturé un sourire, un chant ou un instant de danse durant
            les cérémonies ? Déposez vos clichés et courtes vidéos ici. Pour
            protéger la vie privée de chaque famille,{" "}
            <strong className="font-medium text-ink">
              aucun fichier ne devient public automatiquement
            </strong>{" "}
            : Daba et Daniel valident chaque souvenir avant son entrée dans
            l&apos;album.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Upload Studio */}
          <div className="lg:col-span-7">
            <div className="border border-ink/12 bg-paper p-7 sm:p-10">
              {doneCount !== null ? (
                <div className="py-8 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-sage" strokeWidth={1.5} />
                  <h2 className="mt-4 font-display text-3xl font-light text-ink">
                    Merci ! {doneCount} souvenir{doneCount > 1 ? "s" : ""} reçu
                    {doneCount > 1 ? "s" : ""}
                  </h2>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ink-muted">
                    Vos fichiers ont rejoint la file de modération sécurisée.
                    Vous pouvez les examiner et les publier depuis{" "}
                    <Link
                      href="/admin"
                      className="font-medium text-ink underline underline-offset-2"
                    >
                      l&apos;espace d&apos;administration
                    </Link>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={() => setDoneCount(null)}
                    className="mt-7 bg-indigo-night px-6 py-3 font-mono text-[11px] uppercase tracking-[0.22em] text-paper hover:bg-brass-deep"
                  >
                    Envoyer d&apos;autres souvenirs
                  </button>
                </div>
              ) : (
                <form onSubmit={handleUpload} className="space-y-6">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contrib-author"
                        className="block font-mono text-[10px] uppercase tracking-[0.24em] text-ink-muted"
                      >
                        Votre nom *
                      </label>
                      <input
                        id="contrib-author"
                        type="text"
                        required
                        value={authorName}
                        onChange={(e) => setAuthorName(e.target.value)}
                        placeholder="Ex. Moussa Faye"
                        className="mt-1.5 w-full border border-ink/20 bg-paper px-4 py-3 text-sm text-ink focus:border-brass focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contrib-ceremony"
                        className="block font-mono text-[10px] uppercase tracking-[0.24em] text-ink-muted"
                      >
                        Cérémonie concernée *
                      </label>
                      <select
                        id="contrib-ceremony"
                        value={chapterSlug}
                        onChange={(e) => setChapterSlug(e.target.value)}
                        className="mt-1.5 w-full border border-ink/20 bg-paper px-4 py-3 text-sm text-ink focus:border-brass focus:outline-none"
                      >
                        {ceremonies.map((c) => (
                          <option key={c.id} value={c.slug}>
                            {c.romanNumeral}. {c.title}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Dropzone */}
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.24em] text-ink-muted">
                      Vos photos ou courtes vidéos (max. 8 fichiers) *
                    </span>
                    <label className="mt-2 flex cursor-pointer flex-col items-center justify-center border border-dashed border-brass/60 bg-stone/45 px-6 py-10 text-center transition hover:bg-stone/80">
                      <Upload className="h-7 w-7 text-brass-deep" strokeWidth={1.4} />
                      <span className="mt-3 font-display text-2xl text-ink">
                        Toucher pour sélectionner vos souvenirs
                      </span>
                      <span className="mt-1.5 text-xs text-ink-muted">
                        Photos jusqu&apos;à {MAX_PHOTO_MB} Mo · Courtes vidéos
                        jusqu&apos;à {MAX_VIDEO_MB} Mo
                      </span>
                      <input
                        type="file"
                        multiple
                        accept="image/*,video/*"
                        onChange={handleFileChange}
                        className="sr-only"
                      />
                    </label>

                    {files.length > 0 && (
                      <ul className="mt-4 divide-y divide-ink/10 border border-ink/12 bg-paper">
                        {files.map((f) => (
                          <li
                            key={`${f.name}-${f.size}`}
                            className="flex items-center justify-between px-4 py-2.5 text-xs"
                          >
                            <span className="inline-flex items-center gap-2 truncate text-ink">
                              {f.type.startsWith("video/") ? (
                                <Film className="h-3.5 w-3.5 text-brass-deep" />
                              ) : (
                                <Camera className="h-3.5 w-3.5 text-brass-deep" />
                              )}
                              <span className="truncate">{f.name}</span>
                            </span>
                            <span className="shrink-0 font-mono text-[10px] text-ink-muted">
                              {(f.size / (1024 * 1024)).toFixed(2)} Mo
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contrib-caption"
                      className="block font-mono text-[10px] uppercase tracking-[0.24em] text-ink-muted"
                    >
                      Légende ou anecdote (facultatif)
                    </label>
                    <input
                      id="contrib-caption"
                      type="text"
                      value={caption}
                      onChange={(e) => setCaption(e.target.value)}
                      placeholder="Ex. À la sortie de l'église, quelle émotion !"
                      className="mt-1.5 w-full border border-ink/20 bg-paper px-4 py-3 text-sm text-ink focus:border-brass focus:outline-none"
                    />
                  </div>

                  {/* Privacy Consent */}
                  <label className="flex cursor-pointer items-start gap-3 border border-ink/10 bg-stone/50 p-4 text-xs leading-relaxed text-ink-muted">
                    <input
                      type="checkbox"
                      checked={consentChecked}
                      onChange={(e) => setConsentChecked(e.target.checked)}
                      className="mt-0.5 accent-indigo-night"
                    />
                    <span>
                      Je confirme partager ces souvenirs avec l&apos;accord
                      respectueux des personnes photographiées. Je comprends
                      qu&apos;ils seront vérifiés par Daba et Daniel avant toute
                      publication.
                    </span>
                  </label>

                  {progress !== null && (
                    <div>
                      <div className="flex justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-brass-deep">
                        <span>Transmission en cours...</span>
                        <span>{progress}%</span>
                      </div>
                      <div className="mt-2 h-1.5 w-full bg-stone">
                        <div
                          className="h-full bg-brass transition-all duration-300"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    </div>
                  )}

                  {error && (
                    <p role="alert" className="text-xs text-garnet">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={progress !== null}
                    className="inline-flex w-full items-center justify-center gap-2.5 bg-indigo-night px-6 py-4 font-mono text-[11px] uppercase tracking-[0.22em] text-paper transition hover:bg-brass-deep disabled:opacity-60"
                  >
                    <ShieldCheck className="h-4 w-4" />
                    <span>Envoyer pour modération</span>
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Right: Printable Reception Table QR Code Card */}
          <div className="lg:col-span-5">
            <div className="border border-brass/40 bg-woven-indigo p-8 text-center text-paper sm:p-10">
              <div className="flex justify-center">
                <Monogram tone="brass" size={56} />
              </div>
              <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.3em] text-brass-glow">
                Carte de table · Réception
              </p>
              <h2 className="mt-2 font-display text-3xl font-light text-paper">
                Partagez vos clichés en un scan
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-paper/70">
                Posez ce QR Code sur les tables de réception le 16 janvier 2027
                à Dakar : vos invités accèdent instantanément à cet espace de
                dépôt depuis leur smartphone.
              </p>

              <div className="mx-auto mt-7 flex h-56 w-56 items-center justify-center border border-brass/50 bg-paper p-3">
                {qrDataUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={qrDataUrl}
                    alt="QR Code d'accès à l'album participatif des invités"
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <QrCode className="h-16 w-16 text-ink/40" />
                )}
              </div>

              <p className="mt-5 font-display text-lg italic text-brass-glow">
                Daba Diarra &amp; Daniel Dione · 16.01.2027
              </p>

              {qrDataUrl && (
                <a
                  href={qrDataUrl}
                  download="qrcode-souvenirs-daba-daniel.png"
                  className="mt-6 inline-block border border-brass/60 px-5 py-2.5 font-mono text-[10.5px] uppercase tracking-[0.2em] text-brass-glow transition hover:bg-brass hover:text-indigo-night"
                >
                  Télécharger le QR Code (PNG)
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
