import type { Metadata } from "next";
import { StoryAndPerspectives } from "@/components/story/StoryAndPerspectives";

export const metadata: Metadata = {
  title: "Notre Histoire & Deux Regards",
  description:
    "Découvrez la chronique amoureuse et les regards croisés de Daba Diarra et Daniel Dione.",
};

export default function HistoirePage() {
  return <StoryAndPerspectives />;
}
