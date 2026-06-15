// Server-only file-based content store. Read by the public pages, written by the
// admin API routes.
//
// Storage location:
//   - Local dev: ./data/content.json (committed seed, edited in place).
//   - Production (e.g. Render): set DATA_DIR to a PERSISTENT DISK mount (e.g.
//     /var/data). On first boot the seed is copied onto the disk, then all admin
//     edits persist there across deploys/restarts.
import fs from "fs";
import path from "path";
import type { Content, Project } from "./types";

const DATA_DIR = process.env.DATA_DIR || path.join(process.cwd(), "data");
const FILE = path.join(DATA_DIR, "content.json");
const SEED = path.join(process.cwd(), "data", "content.json"); // bundled in the repo

function ensureSeed() {
  if (fs.existsSync(FILE)) return;
  fs.mkdirSync(DATA_DIR, { recursive: true });
  if (fs.existsSync(SEED) && path.resolve(SEED) !== path.resolve(FILE)) fs.copyFileSync(SEED, FILE);
}

export function readContent(): Content {
  ensureSeed();
  return JSON.parse(fs.readFileSync(FILE, "utf8")) as Content;
}

export function writeContent(c: Content): void {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(FILE, JSON.stringify(c, null, 2));
}

export const getContent = readContent;
export const getProject = (slug: string): Project | undefined =>
  readContent().projects.find((p) => p.slug === slug);
