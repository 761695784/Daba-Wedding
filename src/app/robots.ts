import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  // Désactivation par défaut de l'indexation pour préserver l'intimité familiale
  return {
    rules: {
      userAgent: "*",
      disallow: "/",
    },
  };
}
