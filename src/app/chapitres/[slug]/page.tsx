import { Suspense } from "react";
import type { Metadata } from "next";
import { ChapterDetailView } from "@/components/chapters/ChapterDetailView";
import { INITIAL_DEMO_DATA } from "@/lib/data/demo-data";

export function generateStaticParams() {
  return INITIAL_DEMO_DATA.chapters.map((ch) => ({ slug: ch.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const ch = INITIAL_DEMO_DATA.chapters.find((c) => c.slug === slug);
  return {
    title: ch ? `Chapitre ${ch.romanNumeral} — ${ch.title}` : "Chapitre",
    description:
      ch?.introduction ??
      "Chapitre du mariage de Daba Diarra et Daniel Dione à Dakar.",
  };
}

async function ChapterContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <ChapterDetailView slug={slug} />;
}

export default function ChapterSlugPage(props: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-indigo-night text-paper">
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-brass-glow">
            Ouverture du chapitre...
          </p>
        </div>
      }
    >
      <ChapterContent params={props.params} />
    </Suspense>
  );
}
