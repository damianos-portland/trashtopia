import { NextResponse } from "next/server";
import { isAuthed } from "@/lib/auth";
import { readContent, writeContent } from "@/lib/content";
import type { Content } from "@/lib/types";

export async function GET() {
  if (!(await isAuthed())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return NextResponse.json(readContent());
}

const slugify = (s: string) => s.toLowerCase().normalize("NFD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export async function PUT(req: Request) {
  if (!(await isAuthed())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = (await req.json().catch(() => null)) as Content | null;
  if (!body || !body.studio || !Array.isArray(body.projects)) {
    return NextResponse.json({ error: "Invalid content" }, { status: 400 });
  }
  // normalise: ensure every project has a unique non-empty slug
  const seen = new Set<string>();
  body.projects = body.projects.map((p, i) => {
    let slug = p.slug?.trim() || slugify(p.title || `project-${i + 1}`) || `project-${i + 1}`;
    while (seen.has(slug)) slug = `${slug}-${i + 1}`;
    seen.add(slug);
    return { ...p, slug, n: String(i + 1).padStart(2, "0") };
  });
  writeContent(body);
  return NextResponse.json({ ok: true });
}
