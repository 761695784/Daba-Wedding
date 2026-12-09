/**
 * ADAPTATEUR SUPABASE — PRÊT POUR L'INTÉGRATION PRODUCTION
 * --------------------------------------------------------
 * Variables d'environnement à configurer lors du passage en production :
 *   NEXT_PUBLIC_SUPABASE_URL
 *   NEXT_PUBLIC_SUPABASE_ANON_KEY
 *   SUPABASE_SERVICE_ROLE_KEY (côté serveur uniquement, jamais exposée au client)
 *
 * Buckets Storage recommandés :
 *   - `public-wedding-media` (albums publics optimisés)
 *   - `private-family-media` (accès via URL signées temporaires)
 *   - `guest-contributions-quarantine` (modération obligatoire avant copie)
 */

export interface BackendConnectionStatus {
  provider: "demo-local" | "supabase";
  isConnected: boolean;
  label: string;
}

export function getBackendConnectionStatus(): BackendConnectionStatus {
  const hasSupabaseUrl = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL);
  const hasSupabaseKey = Boolean(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);

  if (hasSupabaseUrl && hasSupabaseKey) {
    return {
      provider: "supabase",
      isConnected: true,
      label: "Supabase configuré",
    };
  }

  return {
    provider: "demo-local",
    isConnected: false,
    label: "Mode démonstration (stockage local navigateur)",
  };
}
