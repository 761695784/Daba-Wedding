"use client";

import { usePathname } from "next/navigation";
import { EditorialNav } from "@/components/layout/EditorialNav";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { IntroPrelude } from "@/components/layout/IntroPrelude";

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdminRoute = pathname.startsWith("/admin");

  if (isAdminRoute) {
    return <>{children}</>;
  }

  return (
    <div className="flex min-h-screen flex-col">
      <IntroPrelude />
      <EditorialNav />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}
