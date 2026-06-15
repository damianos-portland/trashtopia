import fs from "fs";
import path from "path";

// Serves images uploaded at runtime from the persistent disk (DATA_DIR/uploads).
// Local dev uploads go to public/work and are served statically instead.
export async function GET(_req: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const safe = path.basename(file); // block path traversal
  const dir = process.env.DATA_DIR ? path.join(process.env.DATA_DIR, "uploads") : path.join(process.cwd(), "public", "work");
  const fp = path.join(dir, safe);
  if (!fp.startsWith(dir) || !fs.existsSync(fp)) return new Response("Not found", { status: 404 });
  const buf = fs.readFileSync(fp);
  const ext = safe.split(".").pop()?.toLowerCase();
  const type = ext === "png" ? "image/png" : ext === "webp" ? "image/webp" : ext === "gif" ? "image/gif" : ext === "avif" ? "image/avif" : "image/jpeg";
  return new Response(new Uint8Array(buf), { headers: { "Content-Type": type, "Cache-Control": "public, max-age=3600" } });
}
