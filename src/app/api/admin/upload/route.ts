import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { isAuthed } from "@/lib/auth";

const OK = ["image/jpeg", "image/png", "image/webp", "image/gif", "image/avif"];
const MAX = 10 * 1024 * 1024; // 10MB

export async function POST(req: Request) {
  if (!(await isAuthed())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const form = await req.formData();
  const file = form.get("file");
  if (!(file instanceof File)) return NextResponse.json({ error: "No file" }, { status: 400 });
  if (!OK.includes(file.type)) return NextResponse.json({ error: "Unsupported type" }, { status: 400 });
  const buf = Buffer.from(await file.arrayBuffer());
  if (buf.length > MAX) return NextResponse.json({ error: "File too large (max 10MB)" }, { status: 413 });

  const ext = (file.type.split("/")[1] || "jpg").replace("jpeg", "jpg");
  const base = String(form.get("name") || "img").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "img";
  const fname = `${base}-${Date.now()}.${ext}`;
  // production w/ persistent disk → DATA_DIR/uploads (served via /uploads route);
  // local dev → public/work (served statically by Next).
  const useDisk = !!process.env.DATA_DIR;
  const dir = useDisk ? path.join(process.env.DATA_DIR as string, "uploads") : path.join(process.cwd(), "public", "work");
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, fname), buf);
  return NextResponse.json({ path: `${useDisk ? "/uploads" : "/work"}/${fname}` });
}
