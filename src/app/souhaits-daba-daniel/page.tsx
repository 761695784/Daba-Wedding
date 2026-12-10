import type { Metadata } from "next";
import { PrivateWishesArchive } from "@/components/guestbook/PrivateWishesArchive";

export const metadata: Metadata = {
  title: "Souhaits Privés — Daba & Daniel",
  robots: {
    index: false,
    follow: false,
  },
};

export default function PrivateWishesPage() {
  return <PrivateWishesArchive />;
}
