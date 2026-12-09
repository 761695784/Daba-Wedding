import type { Metadata } from "next";
import { ChaptersIndex } from "@/components/chapters/ChaptersIndex";

export const metadata: Metadata = {
  title: "Les Chapitres du Mariage",
  description:
    "La dot, le mariage civil, le mariage religieux et la réception de Daba Diarra et Daniel Dione à Dakar.",
};

export default function ChapitresPage() {
  return <ChaptersIndex />;
}
