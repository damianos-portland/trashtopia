import crypto from "crypto";
import { cookies } from "next/headers";

const SECRET = process.env.ADMIN_SECRET || "trashtopia-dev-secret-change-me";
export const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "trashtopia";
export const COOKIE = "tt_admin";

export function makeToken(): string {
  return crypto.createHmac("sha256", SECRET).update("trashtopia-admin-v1").digest("hex");
}

export function valid(token?: string): boolean {
  if (!token) return false;
  const a = Buffer.from(token);
  const b = Buffer.from(makeToken());
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

export async function isAuthed(): Promise<boolean> {
  const c = await cookies();
  return valid(c.get(COOKIE)?.value);
}
