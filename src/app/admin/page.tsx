import type { Metadata } from "next";
import { AdminStudio } from "@/components/admin/AdminStudio";

export const metadata: Metadata = {
  title: "Atelier d'Administration",
  description:
    "Gestion des chapitres, photographies, invitations, RSVP et modération du mariage de Daba Diarra et Daniel Dione.",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return <AdminStudio />;
}
