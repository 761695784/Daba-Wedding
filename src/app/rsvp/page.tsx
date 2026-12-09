import { Suspense } from "react";
import type { Metadata } from "next";
import { RSVPExperience } from "@/components/rsvp/RSVPExperience";

export const metadata: Metadata = {
  title: "Confirmation de Présence (RSVP)",
  description:
    "Confirmez votre présence au mariage de Daba Diarra et Daniel Dione le samedi 16 janvier 2027 à Parcelles Assainies, Dakar.",
};

export default function RSVPPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-paper text-ink-muted">
          <p className="font-mono text-xs uppercase tracking-[0.26em]">
            Chargement du formulaire RSVP...
          </p>
        </div>
      }
    >
      <RSVPExperience />
    </Suspense>
  );
}
