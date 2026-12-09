import type { Metadata } from "next";
import { ProgramExperience } from "@/components/program/ProgramExperience";

export const metadata: Metadata = {
  title: "Le Programme & Repères Dakar",
  description:
    "Programme, compte à rebours heure de Dakar et informations pratiques du mariage de Daba Diarra et Daniel Dione.",
};

export default function ProgrammePage() {
  return <ProgramExperience />;
}
