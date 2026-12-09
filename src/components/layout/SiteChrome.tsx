"use client";

import { EditorialNav } from "@/components/layout/EditorialNav";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { IntroPrelude } from "@/components/layout/IntroPrelude";

export function SiteChrome({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <IntroPrelude />
      <EditorialNav />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}
