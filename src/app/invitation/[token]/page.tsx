import { Suspense } from "react";
import type { Metadata } from "next";
import { InteractiveInvitation } from "@/components/invitation/InteractiveInvitation";
import { INITIAL_DEMO_DATA } from "@/lib/data/demo-data";

export function generateStaticParams() {
  return INITIAL_DEMO_DATA.invitations.map((inv) => ({ token: inv.token }));
}

export const metadata: Metadata = {
  title: "Invitation Personnalisée",
  description:
    "Invitation personnelle pour le mariage de Daba Diarra et Daniel Dione — Samedi 16 janvier 2027 à Parcelles Assainies, Dakar.",
  robots: { index: false, follow: false },
};

async function PersonalizedInvitationLoader({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  return <InteractiveInvitation token={token} />;
}

export default function PersonalizedInvitationPage(props: {
  params: Promise<{ token: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[100svh] items-center justify-center bg-woven-indigo text-paper">
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-brass-glow">
            Préparation de votre enveloppe...
          </p>
        </div>
      }
    >
      <PersonalizedInvitationLoader params={props.params} />
    </Suspense>
  );
}
