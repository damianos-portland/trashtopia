import Link from "next/link";
import { notFound } from "next/navigation";
import { getContent, getProject } from "@/lib/content";
import Marquee from "@/components/Marquee";

export const dynamic = "force-dynamic";

export default async function WorkPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const projects = getContent().projects;
  const i = projects.findIndex((x) => x.slug === slug);
  const next = projects[(i + 1) % projects.length];
  const prev = projects[(i - 1 + projects.length) % projects.length];

  return (
    <main className="pt-16">
      <section style={{ backgroundColor: p.color }} className="px-4 pb-10 pt-16 text-ink lg:px-8">
        <Link href="/#work" className="mono text-xs font-bold uppercase tracking-widest hover:underline">← back to work</Link>
        <div className="mono mt-8 flex items-center gap-4 text-sm font-bold uppercase">
          <span>{p.n}</span><span className="text-3xl">{p.emoji}</span>
          <span>{p.status === "live" ? [p.year, p.type].filter(Boolean).join(" · ") : "In development"}</span>
        </div>
        <h1 className="font-display mt-3 max-w-5xl text-5xl leading-[0.9] sm:text-7xl lg:text-8xl">{p.title}</h1>
        {p.blurb && <p className="mt-5 max-w-xl text-lg font-medium">{p.blurb}</p>}
      </section>

      {p.image && (
        <div className="px-4 pt-10 lg:px-8">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.image} alt={p.title} className="aspect-[16/10] w-full border-2 border-ink object-cover" />
        </div>
      )}

      {p.status === "live" ? (
        <section className="grid gap-10 px-4 py-16 lg:grid-cols-[1.4fr_1fr] lg:px-8">
          <div>
            {p.body && <p className="text-xl leading-relaxed text-ink/85 sm:text-2xl">{p.body}</p>}
          </div>
          <aside className="space-y-6 text-sm">
            {p.creators && p.creators.length > 0 && (
              <div>
                <div className="mono mb-2 text-[10px] uppercase tracking-widest text-ink/40">Creators</div>
                {p.creators.map((c) => <div key={c} className="text-ink/85">{c}</div>)}
              </div>
            )}
            {p.meta?.context && <Meta label="Context" value={p.meta.context} />}
            {p.meta?.date && <Meta label="Date" value={p.meta.date} />}
            {p.meta?.supervisor && <Meta label="Supervisor" value={p.meta.supervisor} />}
            {p.meta?.advisors && p.meta.advisors.length > 0 && <Meta label="Advisors" value={p.meta.advisors.join(" · ")} />}
            {p.note && <p className="mono border-t border-ink/15 pt-4 text-[11px] leading-relaxed text-ink/45">{p.note}</p>}
          </aside>
        </section>
      ) : (
        <section className="px-4 py-24 text-center lg:px-8">
          <div className="font-display text-6xl leading-none sm:text-8xl"><span className="stroke">IN</span> DEVELOPMENT</div>
          <p className="mono mx-auto mt-6 max-w-md text-sm uppercase tracking-widest text-ink/50">This project is still cooking. Add the brief, text & images from the admin and it goes live.</p>
        </section>
      )}

      {p.links && p.links.length > 0 && (
        <section className="px-4 pb-10 lg:px-8">
          <h2 className="font-display mb-4 text-2xl">Research / Publications</h2>
          <div className="flex flex-wrap gap-3">
            {p.links.map((l, k) =>
              l.url ? (
                <a key={k} href={l.url} target="_blank" rel="noopener noreferrer" className="border-2 border-ink px-4 py-2.5 text-sm font-bold hover:bg-acid">{l.label} ↗</a>
              ) : (
                <span key={k} className="border-2 border-dashed border-ink/30 px-4 py-2.5 text-sm text-ink/40">{l.label} — link coming</span>
              )
            )}
          </div>
        </section>
      )}

      {p.images && p.images.length > 0 && (
        <section className="px-4 pb-12 lg:px-8">
          <h2 className="font-display mb-4 text-2xl">Gallery</h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {p.images.map((src, k) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={k} src={src} alt={`${p.title} — image ${k + 1}`} className="w-full border-2 border-ink object-cover" />
            ))}
          </div>
        </section>
      )}

      <Marquee text="• MORE FROM TRASHTOPIA STUDIO • FOLLOW THE DIRT " className="border-y-4 border-ink bg-ink py-3 font-display text-2xl text-bone" />
      <nav className="grid border-b-2 border-ink sm:grid-cols-2">
        <Link href={`/work/${prev.slug}`} style={{ ["--c" as string]: prev.color }} className="group border-b-2 border-ink px-4 py-10 hover:bg-[var(--c)] sm:border-b-0 sm:border-r-2 lg:px-8">
          <div className="mono text-xs uppercase tracking-widest text-ink/40">← Previous</div>
          <div className="font-display mt-1 text-3xl leading-[0.95] sm:text-4xl lg:text-5xl">{prev.emoji} {prev.title}</div>
        </Link>
        <Link href={`/work/${next.slug}`} style={{ ["--c" as string]: next.color }} className="group px-4 py-10 text-right hover:bg-[var(--c)] lg:px-8">
          <div className="mono text-xs uppercase tracking-widest text-ink/40">Next →</div>
          <div className="font-display mt-1 text-3xl leading-[0.95] sm:text-4xl lg:text-5xl">{next.title} {next.emoji}</div>
        </Link>
      </nav>
    </main>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="mono mb-1 text-[10px] uppercase tracking-widest text-ink/40">{label}</div>
      <div className="text-ink/85">{value}</div>
    </div>
  );
}
