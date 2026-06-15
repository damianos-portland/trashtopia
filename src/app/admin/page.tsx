import { isAuthed } from "@/lib/auth";
import { readContent } from "@/lib/content";
import Login from "@/components/admin/Login";
import AdminEditor from "@/components/admin/AdminEditor";

export const dynamic = "force-dynamic";
export const metadata = { title: "Admin — Trashtopia Studio", robots: { index: false } };

export default async function AdminPage() {
  const content = readContent();
  if (!(await isAuthed())) return <Login heroImage={content.studio.heroImage} />;
  return <AdminEditor initial={content} />;
}
