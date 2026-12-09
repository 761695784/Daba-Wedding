# L'Écrin de Daba & Daniel — Bordeaux, Ivoire & Or Champagne

**Expérience digitale de mariage — Samedi 16 janvier 2027 · Parcelles Assainies, Dakar, Sénégal**  
Conçue et réalisée par **Majeli Connect**.

---

## 1. Direction artistique & Identité visuelle

### Concept créatif : *« Maison Daba & Daniel — Bordeaux, Ivoire & Or Champagne »*
Inspirée de l'esthétique couture et émotionnelle d'une maison d'attentions sur mesure (`moriahgifts.com`), l'identité repose sur un contraste dramatique et chaleureux entre des actes sombres veloutés et des respirations d'un blanc lumineux :
- **Bordeaux Nuit (`#3B0B13`)** : velours nocturne profond pour l'ouverture cinématique, l'écrin qui s'ouvre au défilement et l'enveloppe 3D.
- **Bordeaux Maison (`#801624`)** : bordeaux royal vibrant pour les chapitres du mariage, les boutons pilules couture et les accents émotionnels.
- **Or Champagne (`#D4AF7C` / `#F3D9B1`)** : halo lumineux interactif, particules dorées, filet fin et sceau.
- **Blanc Pur (`#FFFFFF`)** & **Ivoire Satiné (`#FBF7F0`)** : respirations lumineuses, étiquette calligraphiée et cartons en papier coton.
- **Encre Chocolat-Bordeaux (`#502212`)**, **Brun Doux (`#5D4037`)** & **Taupe (`#A98768`)** : typographie chaleureuse sur fond clair.

### Le Monogramme exclusif `D·D × D·D`
Daba Diarra et Daniel Dione partagent la même double initiale **D.D.** Le monogramme entrelace deux arches architecturales `D` en miroir, doublées chacune d'un écho intérieur (les quatre initiales), inscrites dans un losange inspiré de la trame géométrique du *pagne tissé*, avec en son cœur une étoile céleste évoquant à la fois le destin sérère et la bénédiction chrétienne.

Toutes les déclinaisons vectorielles SVG sont disponibles dans `public/brand/` (et téléchargeables depuis `/admin` → *Identité & Modes*) :
- `public/brand/monogram-primary.svg` (laiton)
- `public/brand/monogram-dark.svg` (indigo sombre)
- `public/brand/monogram-light.svg` (albâtre clair)
- `public/brand/monogram-mono.svg` (monochrome impression / dorure à chaud)
- `public/brand/logo-signature.svg` (signature complète avec noms et date)
- `public/brand/seal-wax.svg` (sceau de cire grenat et or)
- `public/brand/monogram-compact.svg` & `src/app/icon.svg` (favicon)

### Typographies (auto-hébergées via `@fontsource`)
- **Display haute couture** : *Bodoni Moda* (tailles optiques, italiques contrastés)
- **Interface & lecture fluide** : *Jost* (300–600)
- **Calligraphie émotionnelle** : *Pinyon Script* (prénom de l'invité en direct sur l'étiquette ivoire, enveloppe scellée et signatures)

Les polices sont **100 % auto-hébergées** dans le bundle Next.js (aucune dépendance externe à Google Fonts, chargement rapide sur mobile à Dakar).

---

## 2. Architecture technique & Dépendances

- **Framework** : Next.js `16.5.1` (App Router, Turbopack, Cache Components & Partial Prerendering)
- **Langage** : TypeScript strict (`strict: true`)
- **Styles** : Tailwind CSS v4 (`@tailwindcss/turbopack`)
- **Dépendances ajoutées** :
  - `motion` : chorégraphies scroll, transitions d'introduction, enveloppe 3D et respect automatique de `prefers-reduced-motion` (`<MotionConfig reducedMotion="user">`).
  - `lucide-react` : iconographie minimaliste fine.
  - `qrcode` (+ `@types/qrcode`) : génération réelle de QR Codes PNG/DataURL pour les invitations individuelles et les cartes de table.
  - `@fontsource/cormorant-garamond`, `@fontsource/plus-jakarta-sans`, `@fontsource/ibm-plex-mono` : polices auto-hébergées.

### Organisation du projet
- `public/brand/` : déclinaisons SVG du monogramme, signature et sceau.
- `public/images/demo/` : 12 photographies éditoriales temporaires cohérentes (modèles fictifs clairement identifiés).
- `src/types/wedding.ts` : modèle de données TypeScript complet et extensible.
- `src/lib/data/demo-data.ts` : source unique centralisée des contenus de démonstration.
- `src/lib/data/repository.ts` : métadonnées des 3 modes d'expérience, des 8 états de chapitres, visibilités et export calendrier `.ics`.
- `src/lib/supabase/schema.sql` & `src/lib/supabase/client-blueprint.ts` : schéma PostgreSQL + politiques Row Level Security (RLS) prêt pour la mise en production.
- `src/lib/audio/soundscape.ts` : sound design optionnel via Web Audio API (jamais lancé automatiquement).
- `src/components/providers/WeddingStoreProvider.tsx` : couche de données réactive (mode démo `localStorage`, interchangeable avec Supabase).
- `src/app/` : routes complètes (`/`, `/invitation`, `/invitation/[token]`, `/histoire`, `/chapitres`, `/chapitres/[slug]`, `/galeries`, `/films`, `/programme`, `/rsvp`, `/livre-dor`, `/souvenirs-invites`, `/remerciements`, `/lettres-avenir`, `/admin`, `/opengraph-image`, `/icon.svg`, `/robots.txt`).

---

## 3. Procédure de remplacement des photographies & contenus authentiques

### Remplacer les photographies temporaires (La Dot, La Mairie, etc.)
1. **Option rapide sans toucher au code (test local)** : ouvrez `/admin` → *Photos & Albums*, sélectionnez le chapitre cible (`la-dot` ou `mariage-civil`) et importez plusieurs photographies simultanément.
2. **Option fichiers du projet** : déposez vos photographies officielles optimisées dans `public/images/officiel/` (ex. `dot-01.jpg`, `mairie-01.jpg`) puis mettez à jour les chemins dans `src/lib/data/demo-data.ts` (en passant `isDemoMedia: false`). Aucun composant n'a besoin d'être modifié.
3. **Option production** : téléversez les albums dans les buckets Supabase Storage (`public-wedding-media` et `private-family-media`).

### Intégrer la véritable histoire d'amour & les regards croisés
- Modifiez directement les étapes narratives et les 11 réponses de Daba et Daniel dans `/admin` → *Histoire & Regards* (ou dans `src/lib/data/demo-data.ts`).
- Les emplacements audio de chaque réponse sont prêts à recevoir les fichiers vocaux MP3/M4A du couple (`audioUrl`).

---

## 4. Fonctionnalités opérationnelles vs simulées (Mode Démonstration)

### Opérationnelles dès maintenant
- Séquence d'ouverture animée du monogramme (passable en un clic, mémorisée par session).
- Navigation éditoriale + *Sommaire* plein écran avec aperçu photographique.
- Enveloppe numérique 3D interactive avec sceau de cire, liens génériques & personnalisés (`/invitation/famille-diarra`, `/invitation/famille-dione`, `/invitation/ami-dakar`, plus tout lien créé dans `/admin`).
- Compte à rebours réel sur le fuseau `Africa/Dakar` + téléchargement calendrier `.ics`.
- Trois modes temporels (`Avant`, `Le mariage`, `Après`) modifiant en direct les priorités du site.
- Huit états de chapitres avec états d'attente artistiques (zéro page vide).
- Galeries éditoriales avec filtres, Lightbox plein écran, navigation clavier/tactile et diaporama.
- Salle de projection cinéma (sans préchargement vidéo lourd).
- QR Codes réels téléchargeables pour les tables de réception et les invitations individuelles.
- Export CSV des confirmations RSVP.
- Modération complète du Livre d'Or et des contributions photo des invités (validation → publication immédiate en galerie).

### Simulées en local (à connecter à Supabase pour la production)
- **Persistance & stockage** : les ajouts (RSVP, Livre d'Or, photos importées, nouveaux chapitres, nouvelles invitations) sont sauvegardés dans le `localStorage` du navigateur.
- **Authentification administrateur** : `/admin` est librement explorable en démonstration ; en production, connecter **Supabase Auth** (rôle `couple_admin`) et protéger les routes via Server Actions / middleware serveur.
- **Lettres pour l'avenir** : le déverrouillage temporel réel est écrit dans `src/lib/supabase/schema.sql` (`auth.jwt() ->> 'role' = 'couple_admin' and now() >= unlock_at`), jamais basé sur un verrou frontend.
- **Médias privés** : utiliser les URL signées temporaires de Supabase Storage pour les albums `family_private` et `couple_only`.

### Services externes à connecter pour la mise en ligne
1. **Supabase** (PostgreSQL + RLS + Auth + Storage) — exécuter `src/lib/supabase/schema.sql` et renseigner `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`.
2. **Déploiement** : Vercel ou hébergement Node.js compatible Next.js 16.
3. **Domaine & Aperçu WhatsApp** : mettre à jour `metadataBase` dans `src/app/layout.tsx` avec le domaine définitif afin que l'image Open Graph (`/opengraph-image`) s'affiche parfaitement dans les partages WhatsApp.
