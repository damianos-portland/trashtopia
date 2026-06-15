"use client";

import { useState } from "react";
import type { Content, Project, TeamMember, ProjectLink, Publication } from "@/lib/types";

const blank = (): Project => ({ slug: "", n: "00", title: "New project", emoji: "✦", color: "#c6ff00", status: "wip", blurb: "" });

async function uploadFile(file: File, name: string): Promise<string | null> {
  const fd = new FormData();
  fd.append("file", file);
  fd.append("name", name);
  const r = await fetch("/api/admin/upload", { method: "POST", body: fd });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) { alert(d.error || "Upload failed"); return null; }
  return d.path as string;
}

export default function AdminEditor({ initial }: { initial: Content }) {
  const [c, setC] = useState<Content>(initial);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [err, setErr] = useState("");

  const studio = (patch: Partial<Content["studio"]>) => setC((s) => ({ ...s, studio: { ...s.studio, ...patch } }));
  const proj = (i: number, patch: Partial<Project>) => setC((s) => ({ ...s, projects: s.projects.map((p, k) => (k === i ? { ...p, ...patch } : p)) }));
  const move = (i: number, d: number) => setC((s) => { const a = [...s.projects]; const j = i + d; if (j < 0 || j >= a.length) return s; [a[i], a[j]] = [a[j], a[i]]; return { ...s, projects: a }; });
  const del = (i: number) => { if (confirm("Delete this project?")) setC((s) => ({ ...s, projects: s.projects.filter((_, k) => k !== i) })); };
  const add = () => setC((s) => ({ ...s, projects: [...s.projects, blank()] }));

  const save = async () => {
    setSaving(true); setErr(""); setSaved(false);
    const r = await fetch("/api/admin/content", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(c) });
    const d = await r.json().catch(() => ({}));
    setSaving(false);
    if (r.ok) { setSaved(true); setTimeout(() => setSaved(false), 2500); }
    else setErr(d.error || "Save failed");
  };
  const logout = async () => { await fetch("/api/admin/logout", { method: "POST" }); window.location.href = "/admin"; };

  return (
    <div className="fixed inset-0 z-[100] overflow-y-auto bg-bone text-ink">
      {/* top bar */}
      <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b-2 border-ink bg-bone/95 px-4 py-3 backdrop-blur lg:px-6">
        <div className="font-display text-xl">TRASHTOPIA<span className="text-limedeep">*</span> <span className="mono text-xs text-ink/50">admin</span></div>
        <div className="flex items-center gap-2">
          {saved && <span className="mono text-xs text-limedeep">saved ✓</span>}
          {err && <span className="mono text-xs text-magenta">{err}</span>}
          <a href="/" target="_blank" className="mono px-3 py-2 text-xs uppercase tracking-widest hover:text-limedeep">View site ↗</a>
          <button onClick={save} disabled={saving} className="bg-ink px-4 py-2 font-display text-sm text-bone disabled:opacity-40">{saving ? "Saving…" : "SAVE"}</button>
          <button onClick={logout} className="mono px-2 py-2 text-xs uppercase tracking-widest text-ink/50 hover:text-magenta">Logout</button>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-4 py-8 lg:px-6">
        {/* STUDIO */}
        <Section title="Studio / Contact">
          <Field label="Tagline" value={c.studio.tagline} onChange={(v) => studio({ tagline: v })} />
          <Area label="About" value={c.studio.about} onChange={(v) => studio({ about: v })} />
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="City" value={c.studio.city} onChange={(v) => studio({ city: v })} />
            <Field label="Email" value={c.studio.email} onChange={(v) => studio({ email: v })} />
          </div>
          <Field label="Instagram URL" value={c.studio.instagram} onChange={(v) => studio({ instagram: v })} />
          <ImageField label="Hero image" value={c.studio.heroImage} name="hero" onChange={(v) => studio({ heroImage: v })} />
          <TeamField team={c.studio.team || []} onChange={(t) => studio({ team: t })} />
          <PublicationsField pubs={c.studio.publications || []} onChange={(p) => studio({ publications: p })} />
        </Section>

        {/* PROJECTS */}
        <div className="mb-3 mt-10 flex items-center justify-between">
          <h2 className="font-display text-2xl">Projects ({c.projects.length})</h2>
          <button onClick={add} className="border-2 border-ink px-3 py-1.5 text-xs font-bold uppercase tracking-widest hover:bg-acid">+ Add project</button>
        </div>

        {c.projects.map((p, i) => (
          <div key={i} className="mb-4 border-2 border-ink/20 p-4">
            <div className="mb-3 flex items-center justify-between">
              <span className="mono text-xs text-ink/50">#{String(i + 1).padStart(2, "0")}</span>
              <div className="flex items-center gap-1">
                <button onClick={() => move(i, -1)} className="border border-ink/30 px-2 py-1 text-xs hover:bg-acid">↑</button>
                <button onClick={() => move(i, 1)} className="border border-ink/30 px-2 py-1 text-xs hover:bg-acid">↓</button>
                <button onClick={() => del(i)} className="border border-ink/30 px-2 py-1 text-xs text-magenta hover:bg-magenta hover:text-bone">✕</button>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-[2fr_1fr]">
              <Field label="Title" value={p.title} onChange={(v) => proj(i, { title: v })} />
              <Field label="Emoji" value={p.emoji} onChange={(v) => proj(i, { emoji: v })} />
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <label className="block">
                <span className="mono mb-1 block text-[10px] uppercase tracking-widest text-ink/40">Status</span>
                <select value={p.status} onChange={(e) => proj(i, { status: e.target.value as Project["status"] })} className="w-full border-2 border-ink/20 bg-bone px-3 py-2 text-sm">
                  <option value="live">Live</option>
                  <option value="wip">In development</option>
                </select>
              </label>
              <Field label="Year" value={p.year || ""} onChange={(v) => proj(i, { year: v })} />
              <label className="block">
                <span className="mono mb-1 block text-[10px] uppercase tracking-widest text-ink/40">Colour</span>
                <input type="color" value={p.color} onChange={(e) => proj(i, { color: e.target.value })} className="h-[38px] w-full border-2 border-ink/20 bg-bone" />
              </label>
            </div>
            <Field label="Type" value={p.type || ""} onChange={(v) => proj(i, { type: v })} />
            <Field label="Short blurb" value={p.blurb || ""} onChange={(v) => proj(i, { blurb: v })} />
            <Area label="Description / body" value={p.body || ""} onChange={(v) => proj(i, { body: v })} />
            <Field label="Creators (comma-separated)" value={(p.creators || []).join(", ")} onChange={(v) => proj(i, { creators: v.split(",").map((s) => s.trim()).filter(Boolean) })} />
            <ImageField label="Cover image (work grid + page header)" value={p.image || ""} name={p.slug || p.title} onChange={(v) => proj(i, { image: v })} />
            <GalleryField images={p.images || []} name={`${p.slug || p.title}-gallery`} onChange={(imgs) => proj(i, { images: imgs })} />
            <LinksField links={p.links || []} onChange={(l) => proj(i, { links: l })} />
          </div>
        ))}
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-2 border-ink p-4 lg:p-6">
      <h2 className="font-display mb-4 text-2xl">{title}</h2>
      <div className="space-y-4">{children}</div>
    </section>
  );
}
function Field({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <label className="block">
      <span className="mono mb-1 block text-[10px] uppercase tracking-widest text-ink/40">{label}</span>
      <input value={value} onChange={(e) => onChange(e.target.value)} className="w-full border-2 border-ink/20 bg-bone px-3 py-2 text-sm outline-none focus:border-ink" />
    </label>
  );
}
function Area({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <label className="block">
      <span className="mono mb-1 block text-[10px] uppercase tracking-widest text-ink/40">{label}</span>
      <textarea value={value} onChange={(e) => onChange(e.target.value)} rows={4} className="w-full border-2 border-ink/20 bg-bone px-3 py-2 text-sm outline-none focus:border-ink" />
    </label>
  );
}
function TeamField({ team, onChange }: { team: TeamMember[]; onChange: (t: TeamMember[]) => void }) {
  const set = (i: number, patch: Partial<TeamMember>) => onChange(team.map((m, k) => (k === i ? { ...m, ...patch } : m)));
  return (
    <div>
      <div className="mono mb-2 flex items-center justify-between text-[10px] uppercase tracking-widest text-ink/40">
        <span>Team / studio members ({team.length})</span>
        <button onClick={() => onChange([...team, { name: "", role: "", bio: "", links: [] }])} className="border-2 border-ink px-3 py-1 font-bold hover:bg-acid">+ Add member</button>
      </div>
      <div className="space-y-3">
        {team.map((m, i) => (
          <div key={i} className="space-y-3 border-2 border-ink/20 p-3">
            <div className="flex items-center justify-between">
              <span className="mono text-[10px] uppercase tracking-widest text-ink/40">Member {i + 1}</span>
              <button onClick={() => onChange(team.filter((_, k) => k !== i))} className="border border-ink/30 px-2 py-1 text-xs text-magenta hover:bg-magenta hover:text-bone">✕</button>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label="Name" value={m.name} onChange={(v) => set(i, { name: v })} />
              <Field label="Role" value={m.role || ""} onChange={(v) => set(i, { role: v })} />
            </div>
            <Area label="Bio / description" value={m.bio || ""} onChange={(v) => set(i, { bio: v })} />
            <LinksField links={m.links || []} onChange={(l) => set(i, { links: l })} />
          </div>
        ))}
      </div>
    </div>
  );
}

function PublicationsField({ pubs, onChange }: { pubs: Publication[]; onChange: (p: Publication[]) => void }) {
  const set = (i: number, patch: Partial<Publication>) => onChange(pubs.map((p, k) => (k === i ? { ...p, ...patch } : p)));
  return (
    <div>
      <div className="mono mb-2 flex items-center justify-between text-[10px] uppercase tracking-widest text-ink/40">
        <span>Publications ({pubs.length})</span>
        <button onClick={() => onChange([...pubs, { date: "", title: "", outlet: "", url: "" }])} className="border-2 border-ink px-3 py-1 font-bold hover:bg-acid">+ Add publication</button>
      </div>
      <div className="space-y-3">
        {pubs.map((p, i) => (
          <div key={i} className="space-y-2 border-2 border-ink/20 p-3">
            <div className="flex items-center justify-between">
              <span className="mono text-[10px] uppercase tracking-widest text-ink/40">Publication {i + 1}</span>
              <button onClick={() => onChange(pubs.filter((_, k) => k !== i))} className="border border-ink/30 px-2 py-1 text-xs text-magenta hover:bg-magenta hover:text-bone">✕</button>
            </div>
            <div className="grid gap-2 sm:grid-cols-[140px_1fr]">
              <Field label="Date" value={p.date} onChange={(v) => set(i, { date: v })} />
              <Field label="Title" value={p.title} onChange={(v) => set(i, { title: v })} />
            </div>
            <Field label="Outlet / context" value={p.outlet || ""} onChange={(v) => set(i, { outlet: v })} />
            <Field label="URL" value={p.url || ""} onChange={(v) => set(i, { url: v })} />
          </div>
        ))}
      </div>
    </div>
  );
}

function LinksField({ links, onChange }: { links: ProjectLink[]; onChange: (l: ProjectLink[]) => void }) {
  const set = (i: number, patch: Partial<ProjectLink>) => onChange(links.map((l, k) => (k === i ? { ...l, ...patch } : l)));
  return (
    <div>
      <div className="mono mb-1 flex items-center justify-between text-[10px] uppercase tracking-widest text-ink/40">
        <span>Research / publications ({links.length})</span>
        <button onClick={() => onChange([...links, { label: "", url: "" }])} className="border-2 border-ink px-3 py-1 font-bold hover:bg-acid">+ Add link</button>
      </div>
      <div className="space-y-2">
        {links.map((l, i) => (
          <div key={i} className="flex gap-2">
            <input value={l.label} onChange={(e) => set(i, { label: e.target.value })} placeholder="Label (e.g. Full research — English)" className="flex-1 border-2 border-ink/20 bg-bone px-3 py-2 text-sm outline-none focus:border-ink" />
            <input value={l.url} onChange={(e) => set(i, { url: e.target.value })} placeholder="https://…" className="flex-1 border-2 border-ink/20 bg-bone px-3 py-2 text-sm outline-none focus:border-ink" />
            <button onClick={() => onChange(links.filter((_, k) => k !== i))} className="border-2 border-ink/20 px-3 text-magenta hover:bg-magenta hover:text-bone">✕</button>
          </div>
        ))}
      </div>
    </div>
  );
}

function GalleryField({ images, name, onChange }: { images: string[]; name: string; onChange: (imgs: string[]) => void }) {
  const [busy, setBusy] = useState(false);
  const addFiles = async (files: FileList) => {
    setBusy(true);
    const added: string[] = [];
    for (const f of Array.from(files)) {
      const path = await uploadFile(f, name);
      if (path) added.push(path);
    }
    setBusy(false);
    onChange([...images, ...added]);
  };
  const remove = (i: number) => onChange(images.filter((_, k) => k !== i));
  const move = (i: number, d: number) => {
    const a = [...images]; const j = i + d;
    if (j < 0 || j >= a.length) return;
    [a[i], a[j]] = [a[j], a[i]]; onChange(a);
  };
  return (
    <div>
      <div className="mono mb-1 flex items-center justify-between text-[10px] uppercase tracking-widest text-ink/40">
        <span>Gallery images ({images.length})</span>
        <label className="cursor-pointer border-2 border-ink px-3 py-1 font-bold hover:bg-acid">
          {busy ? "Uploading…" : "+ Add images"}
          <input type="file" accept="image/*" multiple className="hidden" onChange={(e) => { if (e.target.files?.length) addFiles(e.target.files); e.currentTarget.value = ""; }} />
        </label>
      </div>
      {images.length === 0 ? (
        <div className="border-2 border-dashed border-ink/20 px-3 py-4 text-center text-[11px] text-ink/30">No gallery images yet — add several at once.</div>
      ) : (
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
          {images.map((src, i) => (
            <div key={i} className="group relative border-2 border-ink/20">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt="" className="aspect-square w-full object-cover" />
              <div className="absolute inset-x-0 bottom-0 flex justify-between bg-ink/80 px-1 py-0.5 text-bone opacity-0 transition-opacity group-hover:opacity-100">
                <button onClick={() => move(i, -1)} className="px-1 text-xs hover:text-acid">◀</button>
                <button onClick={() => remove(i)} className="px-1 text-xs hover:text-magenta">✕</button>
                <button onClick={() => move(i, 1)} className="px-1 text-xs hover:text-acid">▶</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function ImageField({ label, value, name, onChange }: { label: string; value: string; name: string; onChange: (v: string) => void }) {
  const [busy, setBusy] = useState(false);
  return (
    <div>
      <span className="mono mb-1 block text-[10px] uppercase tracking-widest text-ink/40">{label}</span>
      <div className="flex items-center gap-3">
        {value ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={value} alt="" className="h-16 w-24 border-2 border-ink/20 object-cover" />
        ) : (
          <div className="grid h-16 w-24 place-items-center border-2 border-dashed border-ink/20 text-[10px] text-ink/30">none</div>
        )}
        <label className="cursor-pointer border-2 border-ink px-3 py-2 text-xs font-bold uppercase tracking-widest hover:bg-acid">
          {busy ? "Uploading…" : "Upload"}
          <input type="file" accept="image/*" className="hidden" onChange={async (e) => {
            const f = e.target.files?.[0]; if (!f) return;
            setBusy(true);
            const path = await uploadFile(f, name || "img");
            setBusy(false);
            if (path) onChange(path);
          }} />
        </label>
        {value && <span className="mono truncate text-[10px] text-ink/40">{value}</span>}
      </div>
    </div>
  );
}
