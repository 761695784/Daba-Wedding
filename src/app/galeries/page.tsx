import type { Metadata } from "next";
import { EditorialGallery } from "@/components/gallery/EditorialGallery";

export const metadata: Metadata = {
  title: "Galeries Photographiques",
  description:
    "Albums éditoriaux et diaporama plein écran du mariage de Daba Diarra et Daniel Dione.",
};

export default function GaleriesPage() {
  return <EditorialGallery />;
}
