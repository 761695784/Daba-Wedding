"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { MotionConfig } from "motion/react";
import { INITIAL_DEMO_DATA } from "@/lib/data/demo-data";
import { soundEngine } from "@/lib/audio/soundscape";
import type {
  ChapterStatus,
  CoupleQuestion,
  GuestbookEntry,
  GuestInvitation,
  MediaContribution,
  MediaItem,
  ModerationStatus,
  RSVPSubmission,
  SiteMode,
  SiteSettings,
  StoryMilestone,
  WeddingChapter,
  WeddingStoreData,
} from "@/types/wedding";

const STORAGE_KEY = "dd_mariage_demo_store_v3";
const SOUND_PREF_KEY = "dd_mariage_sound_pref_v1";
const VISITOR_NAME_KEY = "dd_mariage_visitor_name_v1";

interface WeddingStoreContextValue {
  data: WeddingStoreData;
  isHydrated: boolean;
  visitorName: string;
  setVisitorName: (name: string) => void;
  soundActive: boolean;
  toggleSound: () => void;
  pauseSound: () => void;
  startSoundOnInteraction: () => void;
  playSealChimeIfAllowed: () => void;
  // Site & mode actions
  setSiteMode: (mode: SiteMode) => void;
  updateSettings: (patch: Partial<SiteSettings>) => void;
  // Chapters
  updateChapter: (id: string, patch: Partial<WeddingChapter>) => void;
  setChapterStatus: (id: string, status: ChapterStatus) => void;
  addChapter: (chapter: Omit<WeddingChapter, "id" | "order">) => void;
  // Story & Dual perspectives
  updateMilestone: (id: string, patch: Partial<StoryMilestone>) => void;
  addMilestone: (milestone: Omit<StoryMilestone, "id" | "order">) => void;
  updateQuestionAnswer: (
    id: string,
    speaker: "daba" | "daniel",
    text: string
  ) => void;
  addCoupleQuestion: (question: string, theme: string) => void;
  // Media
  addMediaItems: (items: Omit<MediaItem, "id" | "order">[]) => void;
  updateMediaItem: (id: string, patch: Partial<MediaItem>) => void;
  deleteMediaItem: (id: string) => void;
  // Invitations & RSVP
  addInvitation: (inv: Omit<GuestInvitation, "id" | "rsvpSubmitted">) => void;
  submitRSVP: (
    submission: Omit<RSVPSubmission, "id" | "submittedAtISO" | "isDemoRecord">
  ) => { ok: boolean; error?: string };
  // Guestbook
  addGuestbookEntry: (
    entry: Omit<
      GuestbookEntry,
      "id" | "moderationStatus" | "featured" | "createdAtISO" | "isDemoRecord"
    >
  ) => void;
  moderateGuestbookEntry: (
    id: string,
    status: ModerationStatus,
    featured?: boolean
  ) => void;
  deleteGuestbookEntry: (id: string) => void;
  // Guest contributions
  addMediaContribution: (
    contrib: Omit<
      MediaContribution,
      "id" | "moderationStatus" | "submittedAtISO" | "isDemoRecord"
    >
  ) => void;
  moderateContribution: (id: string, status: ModerationStatus) => void;
  // Reset demo data
  resetDemoData: () => void;
}

const WeddingStoreContext = createContext<WeddingStoreContextValue | null>(null);

function makeId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random()
    .toString(36)
    .slice(2, 7)}`;
}

export function WeddingStoreProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [data, setData] = useState<WeddingStoreData>(INITIAL_DEMO_DATA);
  const [isHydrated, setIsHydrated] = useState(false);
  const [visitorName, setVisitorNameState] = useState("");
  const [soundActive, setSoundActive] = useState(false);

  const setVisitorName = useCallback((name: string) => {
    const clean = name.slice(0, 28);
    setVisitorNameState(clean);
    try {
      window.sessionStorage.setItem(VISITOR_NAME_KEY, clean);
    } catch {
      // ignore
    }
  }, []);

  // Hydrate persisted demo changes from storage after initial hydration commit
  useEffect(() => {
    let active = true;
    const timer = window.setTimeout(() => {
      if (!active) return;
      try {
        const savedVisitor = window.sessionStorage.getItem(VISITOR_NAME_KEY);
        if (savedVisitor) setVisitorNameState(savedVisitor);
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as Partial<WeddingStoreData>;
          setData((prev) => ({
            ...prev,
            ...parsed,
            couple: { ...prev.couple, ...(parsed.couple ?? {}) },
            settings: { ...prev.settings, ...(parsed.settings ?? {}) },
          }));
        }
      } catch {
        // Fallback safely to initial demo data
      } finally {
        setIsHydrated(true);
      }
    }, 0);
    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, []);

  // Persist updates in demo mode
  useEffect(() => {
    if (!isHydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Handle storage quota gracefully (e.g., large data URLs)
    }
  }, [data, isHydrated]);

  const toggleSound = useCallback(() => {
    setSoundActive((prev) => {
      const next = !prev;
      if (next) {
        soundEngine.startAmbient();
      } else {
        soundEngine.stopAmbient();
      }
      try {
        window.localStorage.setItem(SOUND_PREF_KEY, next ? "on" : "muted");
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const pauseSound = useCallback(() => {
    soundEngine.stopAmbient();
    setSoundActive(false);
  }, []);

  // Starts the wedding instrumental synchronously on an explicit user gesture (e.g. tapping the wax seal)
  const startSoundOnInteraction = useCallback(() => {
    let explicitlyMuted = false;
    try {
      explicitlyMuted = window.localStorage.getItem(SOUND_PREF_KEY) === "muted";
    } catch {
      // ignore
    }
    if (explicitlyMuted) return;
    soundEngine.playSealChime();
    const started = soundEngine.startAmbient();
    if (started) {
      setSoundActive(true);
    }
  }, []);

  const playSealChimeIfAllowed = useCallback(() => {
    if (soundActive) {
      soundEngine.playSealChime();
    }
  }, [soundActive]);

  const setSiteMode = useCallback((mode: SiteMode) => {
    setData((prev) => ({
      ...prev,
      settings: { ...prev.settings, mode },
    }));
  }, []);

  const updateSettings = useCallback((patch: Partial<SiteSettings>) => {
    setData((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...patch },
    }));
  }, []);

  const updateChapter = useCallback(
    (id: string, patch: Partial<WeddingChapter>) => {
      setData((prev) => ({
        ...prev,
        chapters: prev.chapters.map((ch) =>
          ch.id === id ? { ...ch, ...patch } : ch
        ),
      }));
    },
    []
  );

  const setChapterStatus = useCallback((id: string, status: ChapterStatus) => {
    setData((prev) => ({
      ...prev,
      chapters: prev.chapters.map((ch) =>
        ch.id === id ? { ...ch, status } : ch
      ),
    }));
  }, []);

  const addChapter = useCallback(
    (chapter: Omit<WeddingChapter, "id" | "order">) => {
      setData((prev) => ({
        ...prev,
        chapters: [
          ...prev.chapters,
          {
            ...chapter,
            id: makeId("ch"),
            order: prev.chapters.length + 1,
          },
        ],
      }));
    },
    []
  );

  const updateMilestone = useCallback(
    (id: string, patch: Partial<StoryMilestone>) => {
      setData((prev) => ({
        ...prev,
        storyMilestones: prev.storyMilestones.map((m) =>
          m.id === id ? { ...m, ...patch } : m
        ),
      }));
    },
    []
  );

  const addMilestone = useCallback(
    (milestone: Omit<StoryMilestone, "id" | "order">) => {
      setData((prev) => ({
        ...prev,
        storyMilestones: [
          ...prev.storyMilestones,
          {
            ...milestone,
            id: makeId("ms"),
            order: prev.storyMilestones.length + 1,
          },
        ],
      }));
    },
    []
  );

  const updateQuestionAnswer = useCallback(
    (id: string, speaker: "daba" | "daniel", text: string) => {
      setData((prev) => ({
        ...prev,
        coupleQuestions: prev.coupleQuestions.map((q): CoupleQuestion => {
          if (q.id !== id) return q;
          if (speaker === "daba") {
            return {
              ...q,
              dabaAnswer: {
                ...q.dabaAnswer,
                text,
                isDemoPlaceholder: false,
              },
            };
          }
          return {
            ...q,
            danielAnswer: {
              ...q.danielAnswer,
              text,
              isDemoPlaceholder: false,
            },
          };
        }),
      }));
    },
    []
  );

  const addCoupleQuestion = useCallback((question: string, theme: string) => {
    setData((prev) => ({
      ...prev,
      coupleQuestions: [
        ...prev.coupleQuestions,
        {
          id: makeId("q"),
          order: prev.coupleQuestions.length + 1,
          question,
          theme,
          dabaAnswer: {
            speaker: "daba",
            text: "Réponse de Daba à compléter depuis l'atelier.",
            isDemoPlaceholder: true,
          },
          danielAnswer: {
            speaker: "daniel",
            text: "Réponse de Daniel à compléter depuis l'atelier.",
            isDemoPlaceholder: true,
          },
          isPublished: true,
        },
      ],
    }));
  }, []);

  const addMediaItems = useCallback(
    (items: Omit<MediaItem, "id" | "order">[]) => {
      setData((prev) => {
        const baseOrder = prev.media.length;
        const created = items.map((item, idx) => ({
          ...item,
          id: makeId("med"),
          order: baseOrder + idx + 1,
        }));
        return {
          ...prev,
          media: [...created, ...prev.media],
        };
      });
    },
    []
  );

  const updateMediaItem = useCallback(
    (id: string, patch: Partial<MediaItem>) => {
      setData((prev) => ({
        ...prev,
        media: prev.media.map((m) => (m.id === id ? { ...m, ...patch } : m)),
      }));
    },
    []
  );

  const deleteMediaItem = useCallback((id: string) => {
    setData((prev) => ({
      ...prev,
      media: prev.media.filter((m) => m.id !== id),
    }));
  }, []);

  const addInvitation = useCallback(
    (inv: Omit<GuestInvitation, "id" | "rsvpSubmitted">) => {
      setData((prev) => ({
        ...prev,
        invitations: [
          { ...inv, id: makeId("inv"), rsvpSubmitted: false },
          ...prev.invitations,
        ],
      }));
    },
    []
  );

  const submitRSVP = useCallback(
    (
      submission: Omit<RSVPSubmission, "id" | "submittedAtISO" | "isDemoRecord">
    ): { ok: boolean; error?: string } => {
      // Prevent duplicate confirmation on the same personalized invitation token
      if (submission.invitationToken) {
        const already = data.rsvps.some(
          (r) => r.invitationToken === submission.invitationToken
        );
        if (already) {
          return {
            ok: false,
            error:
              "Une confirmation a déjà été enregistrée pour cette invitation personnelle. Contactez la famille pour toute modification.",
          };
        }
      }

      const newRsvp: RSVPSubmission = {
        ...submission,
        id: makeId("rsvp"),
        submittedAtISO: new Date().toISOString(),
        isDemoRecord: false,
      };

      setData((prev) => ({
        ...prev,
        rsvps: [newRsvp, ...prev.rsvps],
        invitations: submission.invitationToken
          ? prev.invitations.map((inv) =>
              inv.token === submission.invitationToken
                ? { ...inv, rsvpSubmitted: true }
                : inv
            )
          : prev.invitations,
      }));

      return { ok: true };
    },
    [data.rsvps]
  );

  const addGuestbookEntry = useCallback(
    (
      entry: Omit<
        GuestbookEntry,
        "id" | "moderationStatus" | "featured" | "createdAtISO" | "isDemoRecord"
      >
    ) => {
      const created: GuestbookEntry = {
        ...entry,
        id: makeId("gb"),
        moderationStatus: "pending", // Strict moderation before public display
        featured: false,
        createdAtISO: new Date().toISOString(),
        isDemoRecord: false,
      };
      setData((prev) => ({
        ...prev,
        guestbook: [created, ...prev.guestbook],
      }));
    },
    []
  );

  const moderateGuestbookEntry = useCallback(
    (id: string, status: ModerationStatus, featured?: boolean) => {
      setData((prev) => ({
        ...prev,
        guestbook: prev.guestbook.map((g) =>
          g.id === id
            ? {
                ...g,
                moderationStatus: status,
                featured: featured !== undefined ? featured : g.featured,
              }
            : g
        ),
      }));
    },
    []
  );

  const deleteGuestbookEntry = useCallback((id: string) => {
    setData((prev) => ({
      ...prev,
      guestbook: prev.guestbook.filter((g) => g.id !== id),
    }));
  }, []);

  const addMediaContribution = useCallback(
    (
      contrib: Omit<
        MediaContribution,
        "id" | "moderationStatus" | "submittedAtISO" | "isDemoRecord"
      >
    ) => {
      const created: MediaContribution = {
        ...contrib,
        id: makeId("contrib"),
        moderationStatus: "pending", // Never auto-published
        submittedAtISO: new Date().toISOString(),
        isDemoRecord: false,
      };
      setData((prev) => ({
        ...prev,
        contributions: [created, ...prev.contributions],
      }));
    },
    []
  );

  const moderateContribution = useCallback(
    (id: string, status: ModerationStatus) => {
      setData((prev) => {
        const target = prev.contributions.find((c) => c.id === id);
        let nextMedia = prev.media;
        if (
          target &&
          status === "approved" &&
          target.mediaType === "photo" &&
          !prev.media.some((m) => m.id === `from-${target.id}`)
        ) {
          nextMedia = [
            {
              id: `from-${target.id}`,
              chapterSlug: target.chapterSlug,
              albumId: `alb-${target.chapterSlug}`,
              title: target.caption || `Souvenir partagé par ${target.authorName}`,
              caption: `Contribution d'invité · ${target.authorName}`,
              src: target.previewUrl,
              aspect: "landscape",
              featured: false,
              isPublished: true,
              isDemoMedia: target.isDemoRecord,
              allowDownload: false,
              order: prev.media.length + 1,
              authorLabel: target.authorName,
            },
            ...prev.media,
          ];
        }
        return {
          ...prev,
          media: nextMedia,
          contributions: prev.contributions.map((c) =>
            c.id === id ? { ...c, moderationStatus: status } : c
          ),
        };
      });
    },
    []
  );

  const resetDemoData = useCallback(() => {
    setData(INITIAL_DEMO_DATA);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  }, []);

  const value = useMemo<WeddingStoreContextValue>(
    () => ({
      data,
      isHydrated,
      visitorName,
      setVisitorName,
      soundActive,
      toggleSound,
      pauseSound,
      startSoundOnInteraction,
      playSealChimeIfAllowed,
      setSiteMode,
      updateSettings,
      updateChapter,
      setChapterStatus,
      addChapter,
      updateMilestone,
      addMilestone,
      updateQuestionAnswer,
      addCoupleQuestion,
      addMediaItems,
      updateMediaItem,
      deleteMediaItem,
      addInvitation,
      submitRSVP,
      addGuestbookEntry,
      moderateGuestbookEntry,
      deleteGuestbookEntry,
      addMediaContribution,
      moderateContribution,
      resetDemoData,
    }),
    [
      data,
      isHydrated,
      visitorName,
      setVisitorName,
      soundActive,
      toggleSound,
      pauseSound,
      startSoundOnInteraction,
      playSealChimeIfAllowed,
      setSiteMode,
      updateSettings,
      updateChapter,
      setChapterStatus,
      addChapter,
      updateMilestone,
      addMilestone,
      updateQuestionAnswer,
      addCoupleQuestion,
      addMediaItems,
      updateMediaItem,
      deleteMediaItem,
      addInvitation,
      submitRSVP,
      addGuestbookEntry,
      moderateGuestbookEntry,
      deleteGuestbookEntry,
      addMediaContribution,
      moderateContribution,
      resetDemoData,
    ]
  );

  return (
    <MotionConfig reducedMotion="user">
      <WeddingStoreContext.Provider value={value}>
        {children}
      </WeddingStoreContext.Provider>
    </MotionConfig>
  );
}

export function useWeddingStore() {
  const ctx = useContext(WeddingStoreContext);
  if (!ctx) {
    throw new Error("useWeddingStore must be used inside WeddingStoreProvider");
  }
  return ctx;
}
