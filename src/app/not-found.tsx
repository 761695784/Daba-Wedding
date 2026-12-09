import Link from "next/link";
import { Monogram } from "@/components/brand/Monogram";

export default function NotFound() {
  return (
    <div className="flex min-h-[82vh] flex-col items-center justify-center bg-woven-indigo px-6 pt-24 text-center text-paper">
      <Monogram tone="brass" size={84} />
      <p className="mt-6 font-mono text-[10.5px] uppercase tracking-[0.34em] text-brass-glow">
        Page introuvable
      </p>
      <h1 className="mt-3 font-display text-4xl font-light text-paper sm:text-5xl">
        Cette page du livre reste à écrire.
      </h1>
      <p className="mt-3 max-w-md text-sm text-paper/70">
        Le lien que vous avez suivi ne correspond à aucun chapitre publié.
      </p>
      <Link
        href="/"
        className="mt-8 border border-brass bg-brass px-6 py-3 font-mono text-[11px] uppercase tracking-[0.22em] text-indigo-night transition hover:bg-brass-glow"
      >
        Revenir à l&apos;accueil
      </Link>
    </div>
  );
}
