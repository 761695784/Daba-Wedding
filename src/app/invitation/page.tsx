import type { Metadata } from "next";
import { InteractiveInvitation } from "@/components/invitation/InteractiveInvitation";

export const metadata: Metadata = {
  title: "L'Invitation Numérique",
  description:
    "Ouvrez l'invitation numérique du mariage de Daba Diarra et Daniel Dione — Samedi 16 janvier 2027 à Parcelles Assainies, Dakar.",
};

export default function InvitationPage() {
  return <InteractiveInvitation />;
}
