import { NextResponse } from "next/server";
import { promises as fs } from "node:fs";
import path from "node:path";
import { del, get, list, put } from "@vercel/blob";
import { getStore } from "@netlify/blobs";
import type { GuestbookEntry } from "@/types/wedding";

const DATA_FILE =
  process.env.GUESTBOOK_DATA_PATH?.trim() ||
  path.join(process.cwd(), "data", "guestbook-wishes.json");
const DATA_DIR = path.dirname(DATA_FILE);

const VERCEL_BLOB_PREFIX = "guestbook-wishes/";
const NETLIFY_STORE_NAME = "mariage-daba-daniel-wishes";

function getSupabaseConfig() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  return { url: url.replace(/\/+$/, ""), key };
}

function hasVercelBlob(): boolean {
  return Boolean(
    process.env.BLOB_READ_WRITE_TOKEN?.trim() ||
      process.env.BLOB_STORE_ID?.trim()
  );
}

function getNetlifyBlobStore() {
  const isNetlify =
    Boolean(process.env.NETLIFY) ||
    Boolean(process.env.NETLIFY_BLOBS_CONTEXT) ||
    Boolean(process.env.SITE_ID);
  if (!isNetlify) return null;
  try {
    return getStore(NETLIFY_STORE_NAME);
  } catch {
    return null;
  }
}

async function putVercelWish(entry: GuestbookEntry): Promise<void> {
  const pathname = `${VERCEL_BLOB_PREFIX}${entry.id}.json`;
  const payload = JSON.stringify(entry);
  try {
    await put(pathname, payload, {
      access: "public",
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: "application/json",
    });
  } catch {
    // Automatically support Private Vercel Blob stores too
    await put(pathname, payload, {
      access: "private",
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: "application/json",
    });
  }
}

async function readVercelWish(
  pathname: string,
  url: string
): Promise<GuestbookEntry | null> {
  // Try authenticated SDK get (works seamlessly for Private & Public stores, bypasses CDN cache)
  for (const access of ["public", "private"] as const) {
    try {
      const result = await get(pathname, { access, useCache: false });
      if (result && result.statusCode === 200 && result.stream) {
        const parsed = (await new Response(result.stream).json()) as GuestbookEntry;
        if (parsed && parsed.id && parsed.message) return parsed;
      }
    } catch {
      // Try next access mode
    }
  }

  // Fallback direct fetch for public blob URLs
  try {
    const res = await fetch(url, { cache: "no-store" });
    if (res.ok) {
      const parsed = (await res.json()) as GuestbookEntry;
      if (parsed && parsed.id && parsed.message) return parsed;
    }
  } catch {
    // ignore
  }
  return null;
}

async function listVercelWishes(): Promise<GuestbookEntry[]> {
  const allBlobs: Array<{ pathname: string; url: string }> = [];
  let cursor: string | undefined = undefined;

  do {
    const page: Awaited<ReturnType<typeof list>> = await list({
      prefix: VERCEL_BLOB_PREFIX,
      limit: 200,
      cursor,
    });
    for (const b of page.blobs) {
      allBlobs.push({ pathname: b.pathname, url: b.url });
    }
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor);

  const loaded = await Promise.all(
    allBlobs.map((b) => readVercelWish(b.pathname, b.url))
  );

  return loaded
    .filter((e): e is GuestbookEntry => Boolean(e))
    .sort(
      (a, b) =>
        new Date(b.createdAtISO).getTime() - new Date(a.createdAtISO).getTime()
    );
}

async function deleteVercelWish(id: string): Promise<void> {
  const exactPath = `${VERCEL_BLOB_PREFIX}${id}.json`;
  try {
    await del(exactPath);
    return;
  } catch {
    // Look up by prefix if URL is needed
  }
  const page = await list({ prefix: `${VERCEL_BLOB_PREFIX}${id}` });
  if (page.blobs.length > 0) {
    await del(page.blobs.map((b) => b.url));
  }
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
  // 1. Vercel Blob (automatic on mariage-daba.vercel.app once Blob Store is connected)
  if (hasVercelBlob()) {
    try {
      const entries = await listVercelWishes();
      return NextResponse.json({ entries, storage: "vercel-blob" });
    } catch {
      // Fall through cleanly
    }
  }

  // 2. Supabase (if configured)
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
      // Fall through cleanly
    }
  }

  // 3. Netlify Blobs (if deployed on Netlify)
  const blobStore = getNetlifyBlobStore();
  if (blobStore) {
    try {
      const { blobs } = await blobStore.list({ prefix: "wish:" });
      const loaded = await Promise.all(
        blobs.map(async (b) => {
          try {
            return (await blobStore.get(b.key, {
              type: "json",
            })) as GuestbookEntry | null;
          } catch {
            return null;
          }
        })
      );
      const entries = loaded
        .filter((e): e is GuestbookEntry => Boolean(e && e.id && e.message))
        .sort(
          (a, b) =>
            new Date(b.createdAtISO).getTime() -
            new Date(a.createdAtISO).getTime()
        );
      return NextResponse.json({ entries, storage: "netlify-blobs" });
    } catch {
      // Fall through cleanly
    }
  }

  // 4. Local JSON file (dev / VPS)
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
        ? body.id.trim().replace(/[^a-zA-Z0-9_-]/g, "")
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

  // 1. Vercel Blob (individual JSON object per wish — zero overwrite race condition)
  if (hasVercelBlob()) {
    try {
      await putVercelWish(entry);
      return NextResponse.json(
        { entry, storage: "vercel-blob" },
        { status: 201 }
      );
    } catch {
      // Fall through cleanly
    }
  }

  // 2. Supabase (if configured)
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
        return NextResponse.json(
          { entry, storage: "supabase" },
          { status: 201 }
        );
      }
    } catch {
      // Fall through cleanly
    }
  }

  // 3. Netlify Blobs
  const blobStore = getNetlifyBlobStore();
  if (blobStore) {
    try {
      await blobStore.setJSON(`wish:${entry.id}`, entry);
      return NextResponse.json(
        { entry, storage: "netlify-blobs" },
        { status: 201 }
      );
    } catch {
      // Fall through cleanly
    }
  }

  // 4. Local JSON file
  try {
    const existing = await readLocalWishes();
    const next = [entry, ...existing.filter((item) => item.id !== entry.id)];
    await writeLocalWishes(next);
    return NextResponse.json({ entry, storage: "file" }, { status: 201 });
  } catch {
    return NextResponse.json({ entry, storage: "memory" }, { status: 201 });
  }
}

export async function DELETE(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id")?.trim().replace(/[^a-zA-Z0-9_-]/g, "");

  if (!id) {
    return NextResponse.json(
      { error: "Identifiant manquant." },
      { status: 400 }
    );
  }

  if (hasVercelBlob()) {
    try {
      await deleteVercelWish(id);
      return NextResponse.json({ ok: true, storage: "vercel-blob" });
    } catch {
      // Fall through cleanly
    }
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
      // Fall through cleanly
    }
  }

  const blobStore = getNetlifyBlobStore();
  if (blobStore) {
    try {
      await blobStore.delete(`wish:${id}`);
      return NextResponse.json({ ok: true, storage: "netlify-blobs" });
    } catch {
      // Fall through cleanly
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
