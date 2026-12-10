import type { MediaItem, WeddingStoreData } from "@/types/wedding";

/**
 * LIENS OFFICIELS GOOGLE MAPS — 16 JANVIER 2027
 */
export const WEDDING_VENUE_MAPS = {
  eglise: "https://maps.app.goo.gl/RPAxBeeGXLc9N22k8",
  reception: "https://share.google/sSMGWZN5g4EiW4EDe",
} as const;

/**
 * MÉDIAS OFFICIELS DE DABA DIARRA & DANIEL DIONE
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
    anecdote:
      "Douceur et élégance en satin chocolat brodé à la sortie de la mairie.",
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
    title:
      highlight?.title ?? `Mariage Civil · Instant ${String(num).padStart(2, "0")}`,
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
      "« Il n'est pas bon que l'homme soit seul ; je lui ferai une aide semblable à lui. »",
  },

  // Histoire authentique inspirée directement du témoignage vocal de Daba
  storyMilestones: [
    {
      id: "ms-01",
      order: 1,
      chapterCode: "IL Y A DEUX ANS",
      periodLabel: "La rencontre",
      title: "Deux caractères qui se reconnaissent",
      narrative:
        "Il y a environ deux ans, leurs chemins se sont croisés. Ce n'a pas été un coup de foudre fulgurant, mais quelque chose de plus profond et de plus solide : des caractères et des attitudes sincères qui les ont attirés l'un vers l'autre, jusqu'à faire naître un amour vrai.",
      locationLabel: "Dakar, Sénégal",
      imageUrl: "/media/mairie/mairie-12.jpg",
      isDemoContent: false,
      isPublished: true,
    },
    {
      id: "ms-02",
      order: 2,
      chapterCode: "LES ÉPREUVES & LA FOI",
      periodLabel: "Grandir ensemble",
      title: "Des fous rires, des larmes et une foi inébranlable",
      narrative:
        "Les tout débuts n'ont pas toujours été faciles. Ils ont connu des hauts et des bas, des éclats de rire, des instants de partage, mais aussi des moments de tristesse et de pleurs. En s'accrochant à leur foi et à leur amour véritable, ils ont tout surmonté côte à côte.",
      locationLabel: "Dakar, Sénégal",
      imageUrl: "/media/mairie/mairie-03.jpg",
      isDemoContent: false,
      isPublished: true,
    },
    {
      id: "ms-03",
      order: 3,
      chapterCode: "L'UNION DES MAISONS",
      periodLabel: "La Dot & La Mairie",
      title: "L'alliance des familles et le oui officiel",
      narrative:
        "Autour des familles Diarra et Dione, la cérémonie traditionnelle de la dot a scellé le respect des aînés et les bénédictions de leurs racines. Puis, au Centre d'État Civil des Parcelles Assainies, leurs signatures et le livret de famille ont gravé leur engagement.",
      locationLabel: "Parcelles Assainies, Dakar",
      imageUrl: "/media/dote/dote-02.jpg",
      isDemoContent: false,
      isPublished: true,
    },
    {
      id: "ms-04",
      order: 4,
      chapterCode: "LES LIENS SACRÉS",
      periodLabel: "Samedi 16 janvier 2027 · 16h",
      title: "Prêts à s'unir devant Dieu",
      narrative:
        "Aujourd'hui, arrivés à cette belle étape de leur vie, Daniel et Daba avancent avec gratitude vers l'Église Universelle Parcelles puis la salle Notre Dame du Liban pour s'unir par les liens sacrés du mariage.",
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
        text: "Ce n'a pas été un coup de foudre immédiat, mais son caractère, sa posture et sa manière d'être m'ont tout de suite touchée et attirée.",
        isDemoPlaceholder: false,
      },
      danielAnswer: {
        speaker: "daniel",
        text: "Sa personnalité vraie, sa grâce naturelle et la sincérité de ses attitudes m'ont immédiatement marqué.",
        isDemoPlaceholder: false,
      },
      isPublished: true,
    },
    {
      id: "q-02",
      order: 2,
      theme: "Les débuts",
      question: "Comment votre histoire a-t-elle pris racine ?",
      dabaAnswer: {
        speaker: "daba",
        text: "Nous nous sommes connus il y a environ deux ans. Au fil de nos échanges et de nos moments de partage, nous nous sommes découverts et aimés profondément.",
        isDemoPlaceholder: false,
      },
      danielAnswer: {
        speaker: "daniel",
        text: "Chaque conversation et chaque moment passé auprès d'elle confirmait que ce que nous bâtissions était authentique et durable.",
        isDemoPlaceholder: false,
      },
      isPublished: true,
    },
    {
      id: "q-03",
      order: 3,
      theme: "Les épreuves",
      question: "Comment avez-vous traversé les débuts ?",
      dabaAnswer: {
        speaker: "daba",
        text: "Au tout début, cela n'a pas toujours été facile. Nous avons connu des hauts et des bas, mais nous avons tenu bon et tout surmonté ensemble.",
        isDemoPlaceholder: false,
      },
      danielAnswer: {
        speaker: "daniel",
        text: "Les défis ne nous ont jamais éloignés : ils nous ont appris à nous écouter, à nous soutenir et à devenir encore plus forts à deux.",
        isDemoPlaceholder: false,
      },
      isPublished: true,
    },
    {
      id: "q-04",
      order: 4,
      theme: "Le déclic",
      question: "Quand as-tu su que c'était un amour véritable ?",
      dabaAnswer: {
        speaker: "daba",
        text: "Lorsque j'ai vu qu'au milieu des joies comme des larmes, notre foi et notre attachement nous ramenaient toujours l'un vers l'autre.",
        isDemoPlaceholder: false,
      },
      danielAnswer: {
        speaker: "daniel",
        text: "Le jour où j'ai réalisé que, quoi que nous traversions, c'était avec elle — et uniquement avec elle — que je voulais aller jusqu'au bout.",
        isDemoPlaceholder: false,
      },
      isPublished: true,
    },
    {
      id: "q-05",
      order: 5,
      theme: "Mémoire vive",
      question: "Quels souvenirs de votre histoire te marquent le plus ?",
      dabaAnswer: {
        speaker: "daba",
        text: "Tous nos fous rires, nos moments de partage, et la joie immense vécue avec nos deux familles lors de la dot et de la mairie.",
        isDemoPlaceholder: false,
      },
      danielAnswer: {
        speaker: "daniel",
        text: "Les éclats de rire partagés au quotidien et l'instant où nous avons tenu notre livret de famille ensemble, le cœur plein de gratitude.",
        isDemoPlaceholder: false,
      },
      isPublished: true,
    },
    {
      id: "q-06",
      order: 6,
      theme: "Admiration",
      question: "Quelle qualité admires-tu le plus chez l'autre ?",
      dabaAnswer: {
        speaker: "daba",
        text: "Son attention, sa fidélité, et surtout le fait que lorsqu'il donne sa parole, il la respecte et va toujours jusqu'au bout.",
        isDemoPlaceholder: false,
      },
      danielAnswer: {
        speaker: "daniel",
        text: "Sa tendresse, sa loyauté, sa force intérieure et la lumière qu'elle apporte dans ma vie chaque jour.",
        isDemoPlaceholder: false,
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
        text: "Sa bienveillance constante, ses petites attentions et nos fous rires spontanés qui effacent toute fatigue.",
        isDemoPlaceholder: false,
      },
      danielAnswer: {
        speaker: "daniel",
        text: "Son rire franc, sa douceur et cette joie sincère qu'elle rayonne dès qu'elle est heureuse.",
        isDemoPlaceholder: false,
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
        text: "Parce qu'il est un homme de parole, attentif et fidèle, avec qui je peux bâtir un foyer solide dans la paix et la foi.",
        isDemoPlaceholder: false,
      },
      danielAnswer: {
        speaker: "daniel",
        text: "Parce qu'elle est mon alliée, ma paix et celle avec qui je veux écrire chaque chapitre de demain.",
        isDemoPlaceholder: false,
      },
      isPublished: true,
    },
    {
      id: "q-09",
      order: 9,
      theme: "La foi",
      question: "Quelle place tient la foi dans votre couple ?",
      dabaAnswer: {
        speaker: "daba",
        text: "Elle est notre ancre. Quand on s'accroche à sa foi et à un amour véritable, on trouve la force d'aller jusqu'au bout.",
        isDemoPlaceholder: false,
      },
      danielAnswer: {
        speaker: "daniel",
        text: "Dieu est le fondement de notre union. C'est dans la prière et la confiance que notre amour a grandi et mûri.",
        isDemoPlaceholder: false,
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
        text: "Un foyer béni, uni et chaleureux, où nous continuerons de tout partager dans la complicité, la joie et le respect.",
        isDemoPlaceholder: false,
      },
      danielAnswer: {
        speaker: "daniel",
        text: "Avancer main dans la main toute notre vie, fidèles à nos promesses et reconnaissants pour chaque saison à venir.",
        isDemoPlaceholder: false,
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
        text: "De marcher à tes côtés avec foi, amour et fidélité, dans les joies comme dans les épreuves, aujourd'hui et pour toujours.",
        isDemoPlaceholder: false,
      },
      danielAnswer: {
        speaker: "daniel",
        text: "De t'aimer, t'honorer, respecter ma parole envers toi et aller jusqu'au bout avec toi tous les jours de notre vie.",
        isDemoPlaceholder: false,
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
          detail:
            "Bénédictions familiales et respect des traditions sénégalaises et sérères.",
        },
        {
          id: "dot-h2",
          title: "Élégance traditionnelle",
          detail: "Les couleurs vibrantes et la complicité radieuse des mariés.",
        },
        {
          id: "dot-h3",
          title: "Livre photo 3D interactif",
          detail:
            "Feuilletez les souvenirs authentiques de cette journée fondatrice.",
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
      timeLabel: "Album & films publiés",
      venueLabel: "Parcelles Assainies, Dakar",
      dressCode: "Satin chocolat & Or champagne",
      coverImage: "/media/mairie/mairie-37.jpg",
      isDemoMedia: false,
      introduction:
        "Les signatures au registre, le livret de famille officiel, les éclats de rire avec les témoins et des portraits inoubliables sous le soleil de Dakar.",
      waitingMessage: "L'album et les films de la mairie sont publiés.",
      highlights: [
        {
          id: "civ-h1",
          title: "Le oui officiel & le Livret de Famille",
          detail: "Centre d'État Civil des Parcelles Assainies, Dakar.",
        },
        {
          id: "civ-h2",
          title: "Portraits & instants de joie",
          detail: "Complicité du couple, témoins, proches et sourires radieux.",
        },
        {
          id: "civ-h3",
          title: "Souvenirs filmés de la mairie",
          detail:
            "Revivez l'ambiance et l'émotion en vidéo directement sur le site.",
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
        "Les photographies et films de la cérémonie religieuse seront dévoilés ici dès après la bénédiction nuptiale.",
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
          detail:
            "Célébration religieuse à partir de 16h00 à Parcelles Assainies, Dakar.",
        },
        {
          id: "rel-h2",
          title: "Les vœux & l'échange des alliances",
          detail:
            "Un engagement sacré confié devant Dieu et devant leurs proches.",
        },
        {
          id: "rel-h3",
          title: "Souvenirs de la bénédiction",
          detail:
            "Les photographies officielles de l'église viendront illuminer ce chapitre.",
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
      dressCode:
        "Chic de soirée · Touche de bordeaux, chocolat ou or bienvenue",
      practicalNote:
        "Après la cérémonie religieuse, célébrons ensemble à la salle de réception Notre Dame du Liban.",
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
          detail:
            "Accueil des familles, des témoins et des amis après la cérémonie religieuse.",
        },
        {
          id: "rec-h2",
          title: "Discours, première danse & célébration",
          detail:
            "Les grands moments festifs capturés en photos et en vidéos.",
        },
        {
          id: "rec-h3",
          title: "Un souvenir pour toujours",
          detail:
            "L'album de la soirée prolongera l'émotion de cette nuit de fête.",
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
          detail: "De nouveaux souvenirs enrichiront cet écrin au fil des années.",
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
      subtitle: "Souvenirs authentiques de la cérémonie traditionnelle",
      coverImage: "/media/dote/dote-02.jpg",
      visibility: "public",
      allowDownload: true,
      isPublished: true,
    },
    {
      id: "alb-civil",
      chapterSlug: "mariage-civil",
      title: "Le Mariage Civil — Parcelles Assainies",
      subtitle: "Portraits officiels & instants de joie à la mairie",
      coverImage: "/media/mairie/mairie-37.jpg",
      visibility: "public",
      allowDownload: true,
      isPublished: true,
    },
    {
      id: "alb-eglise",
      chapterSlug: "mariage-religieux",
      title: "16 Janvier 2027 — Église & Réception",
      subtitle: "Affiche officielle · Bientôt dévoilé le Jour J",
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
      subtitle:
        "Moments authentiques de la cérémonie à la mairie des Parcelles Assainies",
      durationLabel: "Souvenir filmé",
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
      durationLabel: "Souvenir filmé",
      posterImage: "/media/mairie/mairie-55.jpg",
      videoUrl: "/media/mairie/video2mairie.mp4",
      status: "ready",
      isDemoMedia: false,
    },
    {
      id: "film-mairie-3",
      chapterSlug: "mariage-civil",
      category: "mairie",
      title: "Mariage Civil — Film III",
      subtitle: "Main dans la main, fous rires et tendresse sous les palmiers",
      durationLabel: "Souvenir filmé",
      posterImage: "/media/mairie/mairie-12.jpg",
      videoUrl: "/media/video-officielle.mp4",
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
      id: "inv-diarra",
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
      id: "inv-dione",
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
      id: "inv-dakar",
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

  rsvps: [],

  // Livre d'or vierge prêt à accueillir exclusivement les vrais souhaits des invités
  guestbook: [],

  contributions: [],

  thankYouMessages: [],

  privateLetters: [],
};
