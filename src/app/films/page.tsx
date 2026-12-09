import type { Metadata } from "next";
import { CinemaRoom } from "@/components/cinema/CinemaRoom";

export const metadata: Metadata = {
  title: "Les Films & Souvenirs Vidéo",
  description:
    "Salle de projection des films du mariage de Daba Diarra et Daniel Dione.",
};

export default function FilmsPage() {
  return <CinemaRoom />;
}
