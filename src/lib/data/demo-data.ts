import type { MediaItem, WeddingStoreData } from "@/types/wedding";

/**
 * MÉDIAS OFFICIELS DE DABA DIARRA & DANIEL DIONE
 * ----------------------------------------------
 * - Affiche officielle : /media/affiche-mariage.jpeg
 * - La Dot (5 photos réelles) : /media/dote/dote-01.jpg .. dote-05.jpg
 * - La Mairie (63 photos réelles + 2 vidéos réelles) : /media/mairie/
 * - L'Église & La Réception (16 janvier 2027) : prêts à accueillir les vraies photos
 *   via /admin ou en ajoutant les fichiers dans /public/media/eglise/ et /public/media/reception/.
 */

const DOTE_TITLES = [
  "Ensemble, rayonnants",
  "Un regard complice",
  "La joie de la dot",
  "Main dans la main",
  "Deux cœurs unis",
];

const CURATED_MAIRIE_HIGHLIGHTS: Record<
  number,
  { title: string; featured: boolean; anecdote?: string }
> = {
  1: {
    title: "Daba, rayonnante",
    featured: true,
    anecdote: "Douceur et élégance en satin chocolat brodé à la sortie de la mairie.",
  },
  3: {
    title: "Dans ses bras",
    featured: true,
    anecdote: "Un instant de tendresse suspendu entre Daniel et Daba.",
  },
  8: {
    title: "Émotion partagée",
    featured: true,
  },
  12: {
    title: "Marcher ensemble",
    featured: true,
    anecdote: "Main dans la main vers une nouvelle vie.",
  },
  14: {
    title: "Daba & Daniel — Portrait officiel",
    featured: true,
    anecdote: "Sourires lumineux autour du bouquet de roses blanches.",
  },
  15: {
    title: "L'évidence",
    featured: true,
  },
  18: {
    title: "Sourire de la mariée",
    featured: true,
  },
  22: {
    title: "Instants de bonheur",
    featured: true,
  },
  25: {
    title: "Complicité à deux",
    featured: true,
  },
  37: {
    title: "Portée par l'amour",
    featured: true,
    anecdote: "La joie pure de Daniel portant Daba dans ses bras.",
  },
  42: {
    title: "Cœur contre cœur",
    featured: true,
  },
  55: {
    title: "Le Livret de Famille",
    featured: true,
    anecdote: "Centre d'État Civil des Parcelles Assainies — leur oui officiel.",
  },
  62: {
    title: "Entourés de leurs proches",
    featured: false,
  },
};

const REAL_DOTE_MEDIA: MediaItem[] = Array.from({ length: 5 }, (_, idx) => {
  const num = idx + 1;
  return {
    id: `dote-${String(num).padStart(2, "0")}`,
    chapterSlug: "la-dot",
    albumId: "alb-dot",
    title: DOTE_TITLES[idx] ?? `La Dot — Souvenir ${num}`,
    caption: "Cérémonie de la dot · Daba & Daniel",
    src: `/media/dote/dote-${String(num).padStart(2, "0")}.jpg`,
    aspect: "square",
    featured: idx < 3,
    isPublished: true,
    isDemoMedia: false,
    allowDownload: true,
    order: num,
  };
});

const REAL_MAIRIE_MEDIA: MediaItem[] = Array.from({ length: 63 }, (_, idx) => {
  const num = idx + 1;
  const highlight = CURATED_MAIRIE_HIGHLIGHTS[num];
  return {
    id: `mairie-${String(num).padStart(2, "0")}`,
    chapterSlug: "mariage-civil",
    albumId: "alb-civil",
    title: highlight?.title ?? `Mariage Civil · Instant ${String(num).padStart(2, "0")}`,
    caption: "Mairie des Parcelles Assainies · Dakar",
    anecdote: highlight?.anecdote,
    src: `/media/mairie/mairie-${String(num).padStart(2, "0")}.jpg`,
    aspect: num === 37 ? "landscape" : "portrait",
    featured: Boolean(highlight?.featured),
    isPublished: true,
    isDemoMedia: false,
    allowDownload: true,
    order: 10 + num,
  };
});

const OFFICIAL_POSTER_MEDIA: MediaItem = {
  id: "affiche-officielle",
  chapterSlug: "mariage-religieux",
  albumId: "alb-eglise",
  title: "Save the Date — 16 Janvier",
  caption: "Église Universelle Parcelles (16h) · Réception Notre Dame du Liban",
  src: "/media/affiche-mariage.jpeg",
  aspect: "portrait",
  featured: true,
  isPublished: true,
  isDemoMedia: false,
  allowDownload: true,
  order: 100,
};

export const INITIAL_DEMO_DATA: WeddingStoreData = {
  couple: {
    brideFirstName: "Daba",
    brideLastName: "Diarra",
    brideFullName: "Daba Diarra",
    groomFirstName: "Daniel",
    groomLastName: "Dione",
    groomFullName: "Daniel Dione",
    monogramCode: "D·D × D·D",
    cultureLabel: "Héritage sénégalais & traditions sérères",
    faithLabel: "Union traditionnelle, civile & chrétienne",
    bridePortrait: "/media/mairie/mairie-01.jpg",
    groomPortrait: "/media/mairie/mairie-14.jpg",
    heroImage: "/media/mairie/mairie-37.jpg",
    isDemoMedia: false,
  },

  settings: {
    mode: "before",
    experienceTitle: "L'Écrin de Daba & Daniel",
    tagline:
      "Les familles Dione et Diarra vous convient à célébrer l'union de Daniel et Daba le samedi 16 janvier 2027 à 16h à l'Église Universelle Parcelles, suivie de la réception à Notre Dame du Liban.",
    weddingDateISO: "2027-01-16T16:00:00Z", // 16h00 Africa/Dakar (UTC+0)
    weddingDateDisplay: "Samedi 16 janvier 2027 · 16h00",
    timezone: "Africa/Dakar",
    locationShort: "Parcelles Assainies, Dakar",
    locationRegion: "Dakar, Sénégal",
    coordinatesLabel: "14°45′46″N · 17°26′34″O",
    allowSearchIndexing: false,
    showDemoBanner: false,
    soundEnabledByDefault: false,
    soundTrackLabel: "Instrumental officiel — Daba & Daniel",
    studioSignatureText: "Une histoire d'amour, sublimée par",
    studioName: "Majeli Connect",
    studioUrl: "https://majeliconnect.com",
    showStudioSignature: true,
    scripturePlaceholderReference: "Genèse 2 : 18",
    scripturePlaceholderNote:
      "« Il n'est pas bon que l'homme soit seul ; je lui ferai une aide semblable à lui. » — Le verset final retenu par le couple pourra être ajusté depuis l'atelier.",
  },

  // Récit poétique provisoire en attendant les mots personnels de Daba & Daniel
  storyMilestones: [
    {
      id: "ms-01",
      order: 1,
      chapterCode: "PROLOGUE",
      periodLabel: "Le commencement",
      title: "Deux chemins qui se reconnaissent",
      narrative:
        "Certaines rencontres ressemblent à une évidence que le cœur attendait déjà. Entre Daba et Daniel, tout a commencé dans la simplicité d'un sourire, d'une écoute sincère et de cette paix rare que l'on ressent auprès de la bonne personne. (Récit provisoire — prêt pour leurs mots personnels)",
      locationLabel: "Dakar, Sénégal",
      imageUrl: "/media/mairie/mairie-12.jpg",
      isDemoContent: true,
      isPublished: true,
    },
    {
      id: "ms-02",
      order: 2,
      chapterCode: "L'UNION DES FAMILLES",
      periodLabel: "La Dot",
      title: "Quand deux maisons n'en font plus qu'une",
      narrative:
        "Avant de dire oui devant le monde, ils ont choisi d'honorer leurs racines. Autour des familles Diarra et Dione, la dot a scellé le respect des aînés, les bénédictions et la chaleur des traditions qui portent leur foyer.",
      locationLabel: "Dakar, Sénégal",
      imageUrl: "/media/dote/dote-02.jpg",
      isDemoContent: true,
      isPublished: true,
    },
    {
      id: "ms-03",
      order: 3,
      chapterCode: "L'ENGAGEMENT",
      periodLabel: "La Mairie",
      title: "Un oui inscrit pour la vie",
      narrative:
        "Au Centre d'État Civil des Parcelles Assainies, entourés de leurs témoins et de leurs proches, Daniel et Daba ont officiellement uni leurs noms. Un livret de famille serré contre le cœur, et des sourires qui racontent tout.",
      locationLabel: "Parcelles Assainies, Dakar",
      imageUrl: "/media/mairie/mairie-55.jpg",
      isDemoContent: false,
      isPublished: true,
    },
    {
      id: "ms-04",
      order: 4,
      chapterCode: "LA BÉNÉDICTION",
      periodLabel: "Samedi 16 janvier 2027 · 16h",
      title: "Devant Dieu & entourés de vous",
      narrative:
        "Le prochain chapitre s'écrira à l'Église Universelle Parcelles, puis à la salle de réception Notre Dame du Liban. Une journée de grâce, de chants et de fête pour célébrer un amour appelé à durer toute une vie.",
      locationLabel: "Église Universelle Parcelles & Notre Dame du Liban",
      imageUrl: "/media/mairie/mairie-37.jpg",
      isDemoContent: false,
      isPublished: true,
    },
  ],

  coupleQuestions: [
    {
      id: "q-01",
      order: 1,
      theme: "La rencontre",
      question: "Quelle a été ta première impression ?",
      dabaAnswer: {
        speaker: "daba",
        text: "Une présence apaisante, un regard sincère et une douceur qui met immédiatement en confiance. (Réponse provisoire — à personnaliser par Daba)",
        audioDurationLabel: "Voix à enregistrer",
        isDemoPlaceholder: true,
      },
      danielAnswer: {
        speaker: "daniel",
        text: "Son sourire lumineux et cette grâce naturelle qui illumine toute une pièce dès qu'elle arrive. (Réponse provisoire — à personnaliser par Daniel)",
        audioDurationLabel: "Voix à enregistrer",
        isDemoPlaceholder: true,
      },
      isPublished: true,
    },
    {
      id: "q-02",
      order: 2,
      theme: "Les débuts",
      question: "Comment avez-vous commencé à vous parler ?",
      dabaAnswer: {
        speaker: "daba",
        text: "Des échanges simples qui ont vite pris toute la place, jusqu'à ne plus vouloir raccrocher. (À personnaliser par Daba)",
        isDemoPlaceholder: true,
      },
      danielAnswer: {
        speaker: "daniel",
        text: "Chaque conversation me donnait envie d'en savoir un peu plus sur elle et de la faire sourire. (À personnaliser par Daniel)",
        isDemoPlaceholder: true,
      },
      isPublished: true,
    },
    {
      id: "q-03",
      order: 3,
      theme: "L'audace",
      question: "Qui a fait le premier pas ?",
      dabaAnswer: {
        speaker: "daba",
        text: "La réponse officielle de Daba arrive bientôt — et promet déjà quelques sourires !",
        isDemoPlaceholder: true,
      },
      danielAnswer: {
        speaker: "daniel",
        text: "Daniel livrera bientôt sa propre version de ce tout premier pas.",
        isDemoPlaceholder: true,
      },
      isPublished: true,
    },
    {
      id: "q-04",
      order: 4,
      theme: "Le déclic",
      question: "Quand as-tu compris que tu étais amoureux ou amoureuse ?",
      dabaAnswer: {
        speaker: "daba",
        text: "Le jour où son absence s'est fait sentir plus fort que tout et où prier pour notre avenir est devenu naturel. (À personnaliser)",
        isDemoPlaceholder: true,
      },
      danielAnswer: {
        speaker: "daniel",
        text: "Quand j'ai réalisé que chaque projet d'avenir que j'imaginais portait déjà son prénom. (À personnaliser)",
        isDemoPlaceholder: true,
      },
      isPublished: true,
    },
    {
      id: "q-05",
      order: 5,
      theme: "Mémoire vive",
      question: "Quel souvenir de votre relation te marque le plus ?",
      dabaAnswer: {
        speaker: "daba",
        text: "La joie partagée avec nos deux familles lors de la dot et de la mairie. (À personnaliser)",
        isDemoPlaceholder: true,
      },
      danielAnswer: {
        speaker: "daniel",
        text: "L'instant où nous avons tenu notre livret de famille ensemble, le cœur plein de gratitude. (À personnaliser)",
        isDemoPlaceholder: true,
      },
      isPublished: true,
    },
    {
      id: "q-06",
      order: 6,
      theme: "Admiration",
      question: "Quelle qualité admires-tu chez l'autre ?",
      dabaAnswer: {
        speaker: "daba",
        text: "Sa droiture, sa foi et sa façon de veiller sur ceux qu'il aime. (À personnaliser)",
        isDemoPlaceholder: true,
      },
      danielAnswer: {
        speaker: "daniel",
        text: "Sa tendresse, sa force tranquille et la lumière qu'elle apporte autour d'elle. (À personnaliser)",
        isDemoPlaceholder: true,
      },
      isPublished: true,
    },
    {
      id: "q-07",
      order: 7,
      theme: "Complicité",
      question: "Qu'est-ce qui te fait sourire chez l'autre ?",
      dabaAnswer: {
        speaker: "daba",
        text: "Ses petites attentions inattendues et son humour discret. (À personnaliser)",
        isDemoPlaceholder: true,
      },
      danielAnswer: {
        speaker: "daniel",
        text: "Son rire sincère et son enthousiasme contagieux. (À personnaliser)",
        isDemoPlaceholder: true,
      },
      isPublished: true,
    },
    {
      id: "q-08",
      order: 8,
      theme: "Le choix",
      question: "Pourquoi as-tu choisi cette personne ?",
      dabaAnswer: {
        speaker: "daba",
        text: "Parce qu'avec lui, je peux être pleinement moi-même, aimée, respectée et portée vers le haut. (À personnaliser)",
        isDemoPlaceholder: true,
      },
      danielAnswer: {
        speaker: "daniel",
        text: "Parce qu'elle est à la fois ma meilleure amie, ma paix et le foyer que je veux bâtir. (À personnaliser)",
        isDemoPlaceholder: true,
      },
      isPublished: true,
    },
    {
      id: "q-09",
      order: 9,
      theme: "Transformation",
      question: "Qu'est-ce que cette personne a changé dans ta vie ?",
      dabaAnswer: {
        speaker: "daba",
        text: "Elle m'a appris une sérénité nouvelle et la beauté d'avancer à deux. (À personnaliser)",
        isDemoPlaceholder: true,
      },
      danielAnswer: {
        speaker: "daniel",
        text: "Elle a donné encore plus de sens, de chaleur et d'élan à chaque journée. (À personnaliser)",
        isDemoPlaceholder: true,
      },
      isPublished: true,
    },
    {
      id: "q-10",
      order: 10,
      theme: "L'horizon",
      question: "Comment imagines-tu votre avenir ensemble ?",
      dabaAnswer: {
        speaker: "daba",
        text: "Un foyer fondé sur la foi, la joie, l'accueil et les souvenirs partagés en famille. (À personnaliser)",
        isDemoPlaceholder: true,
      },
      danielAnswer: {
        speaker: "daniel",
        text: "Vieillir main dans la main, fidèles à notre promesse et reconnaissants pour chaque saison. (À personnaliser)",
        isDemoPlaceholder: true,
      },
      isPublished: true,
    },
    {
      id: "q-11",
      order: 11,
      theme: "Serment",
      question: "Quelle promesse souhaites-tu lui faire ?",
      dabaAnswer: {
        speaker: "daba",
        text: "De marcher à tes côtés avec fidélité, prière et tendresse, tous les jours de notre vie. (À personnaliser)",
        audioDurationLabel: "Voix à enregistrer",
        isDemoPlaceholder: true,
      },
      danielAnswer: {
        speaker: "daniel",
        text: "De t'aimer, te protéger et te choisir encore et toujours, aujourd'hui comme demain. (À personnaliser)",
        audioDurationLabel: "Voix à enregistrer",
        isDemoPlaceholder: true,
      },
      isPublished: true,
    },
  ],

  chapters: [
    {
      id: "ch-dot",
      slug: "la-dot",
      romanNumeral: "I",
      order: 1,
      title: "La Dot & l'Union des Familles",
      subtitle: "Cérémonie traditionnelle · Maisons Diarra & Dione",
      atmosphere: "dot",
      status: "published",
      visibility: "public",
      dateLabel: "Célébrée en famille",
      timeLabel: "Souvenirs publiés",
      venueLabel: "Dakar, Sénégal",
      dressCode: "Tenues traditionnelles",
      coverImage: "/media/dote/dote-02.jpg",
      isDemoMedia: false,
      introduction:
        "La rencontre chaleureuse des deux familles, les bénédictions des aînés et les sourires radieux de Daba et Daniel scellant l'alliance de leurs maisons.",
      waitingMessage: "Les photographies officielles de la dot sont publiées.",
      highlights: [
        {
          id: "dot-h1",
          title: "L'union des familles Diarra & Dione",
          detail: "Bénédictions familiales et respect des traditions sénégalaises et sérères.",
        },
        {
          id: "dot-h2",
          title: "Élégance traditionnelle",
          detail: "Les couleurs vibrantes et la complicité radieuse des mariés.",
        },
        {
          id: "dot-h3",
          title: "Livre photo 3D interactif",
          detail: "Feuilletez les souvenirs authentiques de cette journée fondatrice.",
        },
      ],
      allowDownloads: true,
    },
    {
      id: "ch-civil",
      slug: "mariage-civil",
      romanNumeral: "II",
      order: 2,
      title: "Le Mariage Civil",
      subtitle: "Centre d'État Civil des Parcelles Assainies",
      atmosphere: "civil",
      status: "published",
      visibility: "public",
      dateLabel: "Célébré à la Mairie",
      timeLabel: "63 photos & 2 vidéos publiées",
      venueLabel: "Parcelles Assainies, Dakar",
      dressCode: "Satin chocolat & Or champagne",
      coverImage: "/media/mairie/mairie-37.jpg",
      isDemoMedia: false,
      introduction:
        "Les signatures au registre, le livret de famille officiel, les éclats de rire avec les témoins et des portraits inoubliables sous le soleil de Dakar.",
      waitingMessage: "L'album complet et les vidéos de la mairie sont publiés.",
      highlights: [
        {
          id: "civ-h1",
          title: "Le oui officiel & le Livret de Famille",
          detail: "Centre d'État Civil des Parcelles Assainies, Dakar.",
        },
        {
          id: "civ-h2",
          title: "63 photographies authentiques",
          detail: "Portraits du couple, témoins, proches et éclats de joie.",
        },
        {
          id: "civ-h3",
          title: "2 films souvenirs de la mairie",
          detail: "Revivez l'ambiance et l'émotion en vidéo directement sur le site.",
        },
      ],
      allowDownloads: true,
    },
    {
      id: "ch-religieux",
      slug: "mariage-religieux",
      romanNumeral: "III",
      order: 3,
      title: "Le Mariage Religieux",
      subtitle: "Bénédiction nuptiale à l'Église Universelle Parcelles",
      atmosphere: "church",
      status: "upcoming",
      visibility: "public",
      dateLabel: "Samedi 16 janvier 2027",
      timeLabel: "À partir de 16h00",
      venueLabel: "Église Universelle Parcelles, Dakar",
      dressCode: "Tenue de cérémonie élégante",
      practicalNote:
        "Les photographies et films de la cérémonie religieuse seront publiés ici dès après la bénédiction nuptiale.",
      coverImage: "/media/affiche-mariage.jpeg",
      isDemoMedia: false,
      introduction:
        "Les familles Dione et Diarra vous convient à la bénédiction nuptiale de Daniel et Daba le samedi 16 janvier 2027 à partir de 16h00 à l'Église Universelle Parcelles.",
      waitingMessage:
        "Rendez-vous le samedi 16 janvier 2027 à 16h à l'Église Universelle Parcelles. Les photographies de la bénédiction seront dévoilées ici dès la célébration.",
      scriptureSlot: {
        reference: "Genèse 2 : 18 — The Love Walk",
        note: "« Il n'est pas bon que l'homme soit seul ; je lui ferai une aide semblable à lui. »",
        isPlaceholder: false,
      },
      highlights: [
        {
          id: "rel-h1",
          title: "Église Universelle Parcelles",
          detail: "Célébration religieuse à partir de 16h00 à Parcelles Assainies, Dakar.",
        },
        {
          id: "rel-h2",
          title: "Les vœux & l'échange des alliances",
          detail: "Un engagement sacré confié devant Dieu et devant leurs proches.",
        },
        {
          id: "rel-h3",
          title: "Album prêt pour le Jour J",
          detail: "Les photos officielles de l'église s'ajouteront directement ici.",
        },
      ],
      allowDownloads: true,
    },
    {
      id: "ch-reception",
      slug: "la-reception",
      romanNumeral: "IV",
      order: 4,
      title: "La Réception",
      subtitle: "Salle de Réception Notre Dame du Liban",
      atmosphere: "reception",
      status: "upcoming",
      visibility: "public",
      dateLabel: "Samedi 16 janvier 2027",
      timeLabel: "À la suite de la bénédiction",
      venueLabel: "Salle de Réception Notre Dame du Liban, Dakar",
      dressCode: "Chic de soirée · Touche de bordeaux, chocolat ou or bienvenue",
      practicalNote:
        "Après la cérémonie religieuse, célébrons ensemble à la salle Notre Dame du Liban. Les photos officielles et celles des invités viendront enrichir cet écrin.",
      coverImage: "/media/mairie/mairie-14.jpg",
      isDemoMedia: false,
      introduction:
        "Place à la fête, aux discours, à la première danse et au partage à la salle de réception Notre Dame du Liban pour célébrer les nouveaux mariés.",
      waitingMessage:
        "Ce chapitre s'illuminera le soir du 16 janvier 2027 à la salle Notre Dame du Liban. Dès les premiers clichés disponibles, l'album de la soirée s'ouvrira ici.",
      highlights: [
        {
          id: "rec-h1",
          title: "Salle Notre Dame du Liban",
          detail: "Accueil des familles, des témoins et des amis après l'église.",
        },
        {
          id: "rec-h2",
          title: "Discours, première danse & célébration",
          detail: "Les grands moments festifs filmés et photographiés.",
        },
        {
          id: "rec-h3",
          title: "Album participatif des invités",
          detail: "Partagez vos propres photos de la soirée via le QR Code sur les tables.",
        },
      ],
      allowDownloads: true,
    },
    {
      id: "ch-avenir",
      slug: "nouveaux-chapitres",
      romanNumeral: "V",
      order: 5,
      title: "Voyage de Noces & Anniversaires",
      subtitle: "La suite d'une histoire vivante",
      atmosphere: "future",
      status: "draft",
      visibility: "guests",
      dateLabel: "À partir de 2027",
      timeLabel: "Chapitre évolutif",
      venueLabel: "Partout où la vie les mènera",
      coverImage: "/media/mairie/mairie-12.jpg",
      isDemoMedia: false,
      introduction:
        "Ce patrimoine numérique continuera de grandir au fil des années : voyage de noces, anniversaires et souvenirs de famille.",
      waitingMessage:
        "Prêt à s'ouvrir lorsque de nouvelles pages de leur vie s'écriront.",
      highlights: [
        {
          id: "fut-h1",
          title: "Un livre qui ne se referme jamais",
          detail: "Ajoutez de nouveaux chapitres depuis /admin à tout moment.",
        },
      ],
      allowDownloads: false,
    },
  ],

  albums: [
    {
      id: "alb-dot",
      chapterSlug: "la-dot",
      title: "La Dot & l'Union des Familles",
      subtitle: "5 photographies authentiques",
      coverImage: "/media/dote/dote-02.jpg",
      visibility: "public",
      allowDownload: true,
      isPublished: true,
    },
    {
      id: "alb-civil",
      chapterSlug: "mariage-civil",
      title: "Le Mariage Civil — Parcelles Assainies",
      subtitle: "63 photographies officielles & moments de joie",
      coverImage: "/media/mairie/mairie-37.jpg",
      visibility: "public",
      allowDownload: true,
      isPublished: true,
    },
    {
      id: "alb-eglise",
      chapterSlug: "mariage-religieux",
      title: "16 Janvier 2027 — Église & Réception",
      subtitle: "Affiche officielle · Album à venir le Jour J",
      coverImage: "/media/affiche-mariage.jpeg",
      visibility: "public",
      allowDownload: true,
      isPublished: true,
    },
  ],

  media: [...REAL_DOTE_MEDIA, ...REAL_MAIRIE_MEDIA, OFFICIAL_POSTER_MEDIA],

  films: [
    {
      id: "film-mairie-1",
      chapterSlug: "mariage-civil",
      category: "mairie",
      title: "Mariage Civil — Film I",
      subtitle: "Moments authentiques de la cérémonie à la mairie des Parcelles Assainies",
      durationLabel: "Vidéo officielle",
      posterImage: "/media/mairie/mairie-37.jpg",
      videoUrl: "/media/mairie/video1mairie.mp4",
      status: "ready",
      isDemoMedia: false,
    },
    {
      id: "film-mairie-2",
      chapterSlug: "mariage-civil",
      category: "mairie",
      title: "Mariage Civil — Film II",
      subtitle: "Sourires, complicité et célébration avec les proches",
      durationLabel: "Vidéo officielle",
      posterImage: "/media/mairie/mairie-55.jpg",
      videoUrl: "/media/mairie/video2mairie.mp4",
      status: "ready",
      isDemoMedia: false,
    },
    {
      id: "film-eglise",
      chapterSlug: "mariage-religieux",
      category: "eglise",
      title: "La Bénédiction Nuptiale — 16 Janvier 2027",
      subtitle: "Église Universelle Parcelles · À partir de 16h00",
      durationLabel: "À venir",
      posterImage: "/media/affiche-mariage.jpeg",
      status: "coming_soon",
      isDemoMedia: false,
    },
    {
      id: "film-reception",
      chapterSlug: "la-reception",
      category: "reception",
      title: "La Réception — Notre Dame du Liban",
      subtitle: "Entrée des mariés, discours, première danse & fête",
      durationLabel: "À venir",
      posterImage: "/media/mairie/mairie-14.jpg",
      status: "coming_soon",
      isDemoMedia: false,
    },
  ],

  invitations: [
    {
      id: "inv-demo-1",
      token: "famille-diarra",
      guestName: "Famille Diarra",
      salutation: "Chère famille Diarra,",
      familyGroup: "Maison de la Mariée",
      invitedCeremonySlugs: [
        "la-dot",
        "mariage-civil",
        "mariage-religieux",
        "la-reception",
      ],
      maxCompanions: 4,
      personalMessage:
        "Votre présence et votre bénédiction illuminent notre union. Rendez-vous le samedi 16 janvier 2027 à 16h à l'Église Universelle Parcelles, puis à la salle de réception Notre Dame du Liban.",
      visibility: "guests",
      rsvpSubmitted: false,
    },
    {
      id: "inv-demo-2",
      token: "famille-dione",
      guestName: "Famille Dione",
      salutation: "Chère famille Dione,",
      familyGroup: "Maison du Marié",
      invitedCeremonySlugs: [
        "la-dot",
        "mariage-civil",
        "mariage-religieux",
        "la-reception",
      ],
      maxCompanions: 4,
      personalMessage:
        "C'est avec une profonde joie que nous vous convions à célébrer notre mariage le samedi 16 janvier 2027 à 16h à l'Église Universelle Parcelles, suivi de la réception à Notre Dame du Liban.",
      visibility: "guests",
      rsvpSubmitted: false,
    },
    {
      id: "inv-demo-3",
      token: "ami-dakar",
      guestName: "Cher(e) Invité(e)",
      salutation: "Cher(e) ami(e),",
      familyGroup: "Proches & Amis",
      invitedCeremonySlugs: ["mariage-religieux", "la-reception"],
      maxCompanions: 1,
      personalMessage:
        "Nous serions très heureux de partager avec vous la bénédiction nuptiale à l'Église Universelle Parcelles (16h) puis la réception à Notre Dame du Liban le samedi 16 janvier 2027.",
      visibility: "guests",
      rsvpSubmitted: false,
    },
  ],

  rsvps: [
    {
      id: "rsvp-demo-1",
      invitationToken: "ami-dakar",
      guestName: "Exemple de confirmation (démo)",
      emailOrPhone: "demo@exemple.local",
      attending: "yes",
      ceremonySlugs: ["mariage-religieux", "la-reception"],
      companionsCount: 1,
      companionsNames: "Accompagnant (démo)",
      dietaryOrNote: "Donnée témoin pour illustrer l'espace admin.",
      messageToCouple: "Félicitations à Daba et Daniel !",
      submittedAtISO: "2026-12-08T18:00:00Z",
      isDemoRecord: true,
    },
  ],

  guestbook: [
    {
      id: "gb-demo-1",
      authorName: "Carte témoin — Livre d'Or",
      relationLabel: "Exemple de mise en page",
      category: "benediction",
      message:
        "Que Dieu bénisse abondamment l'union de Daba et Daniel et fasse rayonner la paix et la joie dans votre foyer. (Carte exemple en attendant les mots de vos proches)",
      moderationStatus: "approved",
      featured: true,
      createdAtISO: "2026-12-08T10:00:00Z",
      isDemoRecord: true,
    },
  ],

  contributions: [],

  thankYouMessages: [
    {
      id: "ty-general",
      recipientGroup: "À tous nos proches",
      title: "Mot de gratitude des mariés",
      message:
        "Emplacement réservé au message général de remerciement que Daba et Daniel adresseront après les célébrations du 16 janvier 2027.",
      isPlaceholder: true,
    },
    {
      id: "ty-parents",
      recipientGroup: "Hommage aux parents",
      title: "Aux familles Dione & Diarra",
      message:
        "Un espace d'honneur consacré aux parents, aux aînés et à la bénédiction familiale qui fonde ce foyer.",
      isPlaceholder: true,
    },
    {
      id: "ty-temoins",
      recipientGroup: "Témoins & Amis",
      title: "À celles et ceux qui marchent à nos côtés",
      message:
        "Emplacement dédié aux mots personnels pour les témoins, les amis proches et toutes les mains précieuses de cette belle aventure.",
      isPlaceholder: true,
    },
  ],

  privateLetters: [
    {
      id: "let-1an",
      milestoneLabel: "Noces de Coton · 1er Anniversaire",
      title: "Lettre pour le 16 janvier 2028",
      unlockDateISO: "2028-01-16T00:00:00Z",
      authorLabel: "Daba & Daniel",
      sealedExcerpt:
        "Scellée jusqu'au premier anniversaire. En production Supabase, le déverrouillage est contrôlé côté serveur.",
      content:
        "[Contenu de démonstration] — En production, cette lettre privée ne s'ouvre côté serveur qu'à partir du 16 janvier 2028.",
      visibility: "couple_only",
      isDemoPlaceholder: true,
    },
    {
      id: "let-5ans",
      milestoneLabel: "Noces de Bois · 5e Anniversaire",
      title: "Lettre pour le 16 janvier 2032",
      unlockDateISO: "2032-01-16T00:00:00Z",
      authorLabel: "Daba & Daniel",
      sealedExcerpt:
        "Promesses et souvenirs destinés à votre cinquième année de mariage.",
      content: "[Contenu de démonstration]",
      visibility: "couple_only",
      isDemoPlaceholder: true,
    },
    {
      id: "let-10ans",
      milestoneLabel: "Noces d'Étain · 10e Anniversaire",
      title: "Lettre pour notre foyer en 2037",
      unlockDateISO: "2037-01-16T00:00:00Z",
      authorLabel: "Daba & Daniel",
      sealedExcerpt:
        "Une capsule temporelle à rouvrir dix ans après ce 16 janvier à Dakar.",
      content: "[Contenu de démonstration]",
      visibility: "couple_only",
      isDemoPlaceholder: true,
    },
  ],
};
