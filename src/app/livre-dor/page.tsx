import type { Metadata } from "next";
import { GuestbookExperience } from "@/components/guestbook/GuestbookExperience";

export const metadata: Metadata = {
  title: "Le Livre d'Or",
  description:
    "Laissez une bénédiction, un souvenir ou un message à Daba Diarra et Daniel Dione.",
};

export default function LivreDorPage() {
  return <GuestbookExperience />;
}
