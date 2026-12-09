export type SiteMode = "before" | "during" | "after";

export type ChapterStatus =
  | "draft"
  | "upcoming"
  | "ongoing"
  | "completed"
  | "preparing"
  | "partial"
  | "published"
  | "private";

export type VisibilityLevel =
  | "public"
  | "guests"
  | "family_private"
  | "couple_only"
  | "admin";

export type ModerationStatus = "pending" | "approved" | "hidden";

export interface CoupleProfile {
  brideFirstName: string;
  brideLastName: string;
  brideFullName: string;
  groomFirstName: string;
  groomLastName: string;
  groomFullName: string;
  monogramCode: string;
  cultureLabel: string;
  faithLabel: string;
  bridePortrait: string;
  groomPortrait: string;
  heroImage: string;
  isDemoMedia: boolean;
}

export interface SiteSettings {
  mode: SiteMode;
  experienceTitle: string;
  tagline: string;
  weddingDateISO: string; // Africa/Dakar main ceremony date
  weddingDateDisplay: string;
  timezone: "Africa/Dakar";
  locationShort: string;
  locationRegion: string;
  coordinatesLabel: string;
  allowSearchIndexing: boolean;
  showDemoBanner: boolean;
  soundEnabledByDefault: boolean;
  soundTrackLabel: string;
  studioSignatureText: string;
  studioName: string;
  studioUrl: string;
  showStudioSignature: boolean;
  scripturePlaceholderReference: string;
  scripturePlaceholderNote: string;
}

export interface StoryMilestone {
  id: string;
  order: number;
  chapterCode: string;
  periodLabel: string;
  title: string;
  narrative: string;
  locationLabel?: string;
  imageUrl?: string;
  isDemoContent: boolean;
  isPublished: boolean;
}

export interface CoupleAnswer {
  speaker: "daba" | "daniel";
  text: string;
  audioUrl?: string;
  audioDurationLabel?: string;
  isDemoPlaceholder: boolean;
}

export interface CoupleQuestion {
  id: string;
  order: number;
  question: string;
  theme: string;
  dabaAnswer: CoupleAnswer;
  danielAnswer: CoupleAnswer;
  isPublished: boolean;
}

export interface CeremonyHighlight {
  id: string;
  title: string;
  detail: string;
}

export interface WeddingChapter {
  id: string;
  slug: string;
  romanNumeral: string;
  order: number;
  title: string;
  subtitle: string;
  atmosphere: "dot" | "civil" | "church" | "reception" | "future";
  status: ChapterStatus;
  visibility: VisibilityLevel;
  dateLabel: string;
  timeLabel: string;
  venueLabel: string;
  dressCode?: string;
  practicalNote?: string;
  coverImage: string;
  isDemoMedia: boolean;
  introduction: string;
  waitingMessage: string;
  scriptureSlot?: {
    reference: string;
    note: string;
    isPlaceholder: boolean;
  };
  highlights: CeremonyHighlight[];
  allowDownloads: boolean;
}

export interface MediaItem {
  id: string;
  chapterSlug: string;
  albumId: string;
  title: string;
  caption?: string;
  anecdote?: string;
  src: string;
  aspect: "landscape" | "portrait" | "square";
  featured: boolean;
  isPublished: boolean;
  isDemoMedia: boolean;
  allowDownload: boolean;
  order: number;
  authorLabel?: string;
}

export interface Album {
  id: string;
  chapterSlug: string;
  title: string;
  subtitle: string;
  coverImage: string;
  visibility: VisibilityLevel;
  allowDownload: boolean;
  isPublished: boolean;
}

export interface VideoFilm {
  id: string;
  chapterSlug: string;
  category:
    | "teaser"
    | "preparatifs"
    | "dot"
    | "mairie"
    | "eglise"
    | "reception"
    | "interview"
    | "discours"
    | "film_officiel";
  title: string;
  subtitle: string;
  durationLabel: string;
  posterImage: string;
  videoUrl?: string;
  status: "ready" | "coming_soon" | "demo_preview";
  isDemoMedia: boolean;
}

export interface GuestInvitation {
  id: string;
  token: string;
  guestName: string;
  salutation: string;
  familyGroup: string;
  emailOrPhone?: string;
  invitedCeremonySlugs: string[];
  maxCompanions: number;
  personalMessage: string;
  visibility: VisibilityLevel;
  rsvpSubmitted: boolean;
}

export interface RSVPSubmission {
  id: string;
  invitationToken?: string;
  guestName: string;
  emailOrPhone: string;
  attending: "yes" | "no";
  ceremonySlugs: string[];
  companionsCount: number;
  companionsNames?: string;
  dietaryOrNote?: string;
  messageToCouple?: string;
  submittedAtISO: string;
  isDemoRecord: boolean;
}

export interface GuestbookEntry {
  id: string;
  authorName: string;
  relationLabel: string;
  category: "felicitations" | "benediction" | "souvenir" | "message";
  message: string;
  photoUrl?: string;
  hasAudioNote?: boolean;
  moderationStatus: ModerationStatus;
  featured: boolean;
  createdAtISO: string;
  isDemoRecord: boolean;
}

export interface MediaContribution {
  id: string;
  authorName: string;
  chapterSlug: string;
  mediaType: "photo" | "video";
  fileName: string;
  previewUrl: string;
  caption?: string;
  moderationStatus: ModerationStatus;
  submittedAtISO: string;
  isDemoRecord: boolean;
}

export interface ThankYouSection {
  id: string;
  recipientGroup: string;
  title: string;
  message: string;
  isPlaceholder: boolean;
}

export interface PrivateLetter {
  id: string;
  milestoneLabel: string;
  title: string;
  unlockDateISO: string;
  authorLabel: string;
  sealedExcerpt: string;
  content: string;
  visibility: "couple_only";
  isDemoPlaceholder: boolean;
}

export interface WeddingStoreData {
  couple: CoupleProfile;
  settings: SiteSettings;
  storyMilestones: StoryMilestone[];
  coupleQuestions: CoupleQuestion[];
  chapters: WeddingChapter[];
  albums: Album[];
  media: MediaItem[];
  films: VideoFilm[];
  invitations: GuestInvitation[];
  rsvps: RSVPSubmission[];
  guestbook: GuestbookEntry[];
  contributions: MediaContribution[];
  thankYouMessages: ThankYouSection[];
  privateLetters: PrivateLetter[];
}
