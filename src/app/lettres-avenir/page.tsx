import type { Metadata } from "next";
import { FutureLettersVault } from "@/components/letters/FutureLettersVault";

export const metadata: Metadata = {
  title: "Lettres pour l'Avenir",
  description:
    "Coffret temporel privé des lettres d'anniversaire de Daba Diarra et Daniel Dione.",
  robots: { index: false, follow: false },
};

export default function LettresAvenirPage() {
  return <FutureLettersVault />;
}
