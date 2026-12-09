import type { Metadata } from "next";
import { GuestContributionsExperience } from "@/components/contributions/GuestContributionsExperience";

export const metadata: Metadata = {
  title: "Souvenirs des Invités",
  description:
    "Partagez vos photos et vidéos du mariage de Daba Diarra et Daniel Dione (modération avant publication).",
};

export default function SouvenirsInvitesPage() {
  return <GuestContributionsExperience />;
}
