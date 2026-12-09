import type { Metadata } from "next";
import { ThankYouExperience } from "@/components/thankyou/ThankYouExperience";

export const metadata: Metadata = {
  title: "Remerciements",
  description:
    "Espace de gratitude et hommage de Daba Diarra et Daniel Dione envers leurs familles et proches.",
};

export default function RemerciementsPage() {
  return <ThankYouExperience />;
}
