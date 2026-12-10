import { NextResponse } from "next/server";
import { promises as fs } from "node:fs";
import path from "node:path";
import type { GuestbookEntry } from "@/types/wedding";

const DATA_FILE =
  process.env.GUESTBOOK_DATA_PATH?.trim() ||
  path.join(process.cwd(), "data", "guestbook-wishes.json");
const DATA_DIR = path.dirname(DATA_FILE);

function getSupabaseConfig() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  return { url: url.replace(/\/+$/, ""), key };
}

async function readLocalWishes(): Promise<GuestbookEntry[]> {
  try {
    const raw = await fs.readFile(/*turbopackIgnore: true*/ DATA_FILE, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as GuestbookEntry[]) : [];
  } catch {
    return [];
  }
}

async function writeLocalWishes(entries: GuestbookEntry[]): Promise<void> {
  await fs.mkdir(/*turbopackIgnore: true*/ DATA_DIR, { recursive: true });
  await fs.writeFile(
    /*turbopackIgnore: true*/ DATA_FILE,
    JSON.stringify(entries, null, 2),
    "utf8"
  );
}

export async function GET() {
  const sb = getSupabaseConfig();

  if (sb) {
    try {
      const res = await fetch(
        `${sb.url}/rest/v1/guestbook_entries?select=*&order=created_at.desc`,
        {
          headers: {
            apikey: sb.key,
            Authorization: `Bearer ${sb.key}`,
          },
          cache: "no-store",
        }
      );

      if (res.ok) {
        const rows = (await res.json()) as Array<{
          id: string;
          author_name: string;
          relation_label?: string | null;
          category?: GuestbookEntry["category"] | null;
          message: string;
          moderation_status?: GuestbookEntry["moderationStatus"] | null;
          featured?: boolean | null;
          created_at?: string | null;
        }>;

        const entries: GuestbookEntry[] = rows.map((r) => ({
          id: String(r.id),
          authorName: r.author_name,
          relationLabel: r.relation_label ?? "",
          category: r.category ?? "benediction",
          message: r.message,
          moderationStatus: r.moderation_status ?? "pending",
          featured: Boolean(r.featured),
          createdAtISO: r.created_at ?? new Date().toISOString(),
          isDemoRecord: false,
        }));

        return NextResponse.json({ entries, storage: "supabase" });
      }
    } catch {
      // Fallback to local JSON store if Supabase request fails
    }
  }

  const entries = await readLocalWishes();
  return NextResponse.json({ entries, storage: "file" });
}

export async function POST(request: Request) {
  let body: {
    id?: string;
    authorName?: string;
    message?: string;
    createdAtISO?: string;
  };

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Corps JSON invalide." }, { status: 400 });
  }

  const authorName = (body.authorName ?? "").trim().slice(0, 120);
  const message = (body.message ?? "").trim().slice(0, 2000);

  if (!authorName || !message) {
    return NextResponse.json(
      { error: "Le nom et le message sont requis." },
      { status: 400 }
    );
  }

  const entry: GuestbookEntry = {
    id:
      typeof body.id === "string" && body.id.trim()
        ? body.id.trim()
        : `gb-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
    authorName,
    relationLabel: "",
    category: "benediction",
    message,
    moderationStatus: "pending",
    featured: false,
    createdAtISO:
      typeof body.createdAtISO === "string" && body.createdAtISO.trim()
        ? body.createdAtISO
        : new Date().toISOString(),
    isDemoRecord: false,
  };

  const sb = getSupabaseConfig();
  if (sb) {
    try {
      const res = await fetch(`${sb.url}/rest/v1/guestbook_entries`, {
        method: "POST",
        headers: {
          apikey: sb.key,
          Authorization: `Bearer ${sb.key}`,
          "Content-Type": "application/json",
          Prefer: "return=representation",
        },
        body: JSON.stringify({
          author_name: entry.authorName,
          relation_label: entry.relationLabel,
          category: entry.category,
          message: entry.message,
          moderation_status: entry.moderationStatus,
          featured: false,
        }),
      });

      if (res.ok) {
        const createdRows = (await res.json()) as Array<{
          id?: string;
          created_at?: string;
        }>;
        const first = createdRows?.[0];
        if (first?.id) entry.id = String(first.id);
        if (first?.created_at) entry.createdAtISO = first.created_at;
        return NextResponse.json({ entry, storage: "supabase" }, { status: 201 });
      }
    } catch {
      // Fallback cleanly to local file
    }
  }

  try {
    const existing = await readLocalWishes();
    const next = [entry, ...existing.filter((item) => item.id !== entry.id)];
    await writeLocalWishes(next);
    return NextResponse.json({ entry, storage: "file" }, { status: 201 });
  } catch {
    // On read-only serverless environments without Supabase configured, still return 201 so localStorage holds it
    return NextResponse.json({ entry, storage: "memory" }, { status: 201 });
  }
}

export async function DELETE(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id")?.trim();

  if (!id) {
    return NextResponse.json({ error: "Identifiant manquant." }, { status: 400 });
  }

  const sb = getSupabaseConfig();
  if (sb) {
    try {
      const res = await fetch(
        `${sb.url}/rest/v1/guestbook_entries?id=eq.${encodeURIComponent(id)}`,
        {
          method: "DELETE",
          headers: {
            apikey: sb.key,
            Authorization: `Bearer ${sb.key}`,
          },
        }
      );
      if (res.ok) {
        return NextResponse.json({ ok: true, storage: "supabase" });
      }
    } catch {
      // fallback
    }
  }

  try {
    const existing = await readLocalWishes();
    const next = existing.filter((item) => item.id !== id);
    await writeLocalWishes(next);
    return NextResponse.json({ ok: true, storage: "file" });
  } catch {
    return NextResponse.json({ ok: true, storage: "memory" });
  }
}
