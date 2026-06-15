import Link from "next/link";
import Marquee from "@/components/Marquee";
import { getContent } from "@/lib/content";

export const dynamic = "force-dynamic";

const stickers = [
  { e: "🗑️", c: "top-[24%] right-[9%]", r: "-12deg", d: "0s" },
  { e: "🚛", c: "top-[66%] right-[15%]", r: "10deg", d: "1.2s" },
  { e: "🎭", c: "top-[44%] right-[33%]", r: "6deg", d: "0.6s" },
  { e: "💥", c: "bottom-[14%] left-[5%]", r: "-8deg", d: "1.8s" },
];

export default function Home() {
  const { studio, projects } = getContent();
  return (
    <main>
      {/* HERO */}
      <section className="relative flex min-h-[100svh] flex-col justify-center px-4 pt-24 lg:px-8">
        <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={studio.heroImage} alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-br from-bone via-bone/65 to-bone/15" />
          <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-bone to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-bone to-transparent" />
        </div>

        <span className="mono mb-5 inline-block w-fit bg-acid px-2 py-1 text-xs uppercase tracking-[0.2em] text-ink">
          ✺ Multidisciplinary practice — {studio.city}
        </span>
        <h1 className="font-display leading-[0.8] text-[19vw] lg:text-[15vw]">
          <span className="block">TRASH</span>
          <span className="block stroke">TOPIA</span>
        </h1>
        <p className="mt-6 max-w-lg text-lg font-medium leading-snug text-ink/80">
          {studio.tagline}. We <span className="bg-acid px-1 text-ink">follow the dirt</span> — turning the city's
          waste, rituals and ruins into material for art, architecture & research.
        </p>

        {stickers.map((s, i) => (
          <span key={i} aria-hidden style={{ ["--r" as string]: s.r, animationDelay: s.d }}
            className={`floaty pointer-events-none absolute hidden text-5xl lg:block ${s.c}`}>{s.e}</span>
        ))}

        <a href="#work" className="mono mt-12 inline-flex w-fit items-center gap-2 border-2 border-ink px-5 py-3 text-xs font-bold uppercase tracking-widest hover:bg-ink hover:text-bone">
          ↓ enter the mess
        </a>
      </section>

      <Marquee text="• WORK • TRASHTOPIA STUDIO • ΣΚΟΥΠΙΔΟΤΟΠΙΑ • FOLLOW THE DIRT • EST. ATHENS " className="border-y-4 border-ink bg-acid py-3 font-display text-2xl text-ink" reverse />

      {/* WORK */}
      <section id="work" className="scroll-mt-20 px-4 pt-16 lg:px-8">
        <div className="flex items-end justify-between">
          <h2 className="font-display text-5xl lg:text-7xl">SELECTED<br />WORK</h2>
          <span className="mono mb-2 text-xs uppercase tracking-widest text-ink/40">({projects.length}) projects</span>
        </div>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <Link key={p.slug} href={`/work/${p.slug}`} style={{ ["--c" as string]: p.color }}
              className="group block overflow-hidden border-2 border-ink">
              <div className="relative aspect-[4/3] overflow-hidden bg-ink">
                {p.image ? (
                  <>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.image} alt={p.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-[var(--c)] opacity-0 mix-blend-multiply transition-opacity duration-300 group-hover:opacity-50" />
                  </>
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-6xl transition-transform duration-500 group-hover:scale-110" style={{ backgroundColor: p.color }}>{p.emoji}</div>
                )}
                <span className="mono absolute left-3 top-3 flex items-center gap-2 text-sm font-bold text-bone mix-blend-difference">
                  {p.n} <span className="text-xl">{p.emoji}</span>
                </span>
                {p.status === "wip" && <span className="mono absolute right-3 top-3 bg-ink px-2 py-0.5 text-[9px] uppercase tracking-widest text-acid">In dev</span>}
              </div>
              <div className="flex items-center justify-between gap-2 bg-ink px-3 py-3 text-bone">
                <h3 className="font-display text-lg leading-[0.95] sm:text-xl">{p.title}</h3>
                <span className="shrink-0 transition-transform group-hover:translate-x-1">↗</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="scroll-mt-20 px-4 py-24 lg:px-8">
        <span className="mono mb-6 inline-block bg-ink px-2 py-1 text-xs uppercase tracking-[0.2em] text-bone">✺ Who / What</span>
        <p className="font-display max-w-5xl text-2xl leading-[1.15] sm:text-4xl">{studio.about}</p>
        <div className="mt-12 grid max-w-3xl gap-6 text-sm text-ink/70 sm:grid-cols-3">
          <div><div className="mono mb-1 text-[10px] uppercase tracking-widest text-ink/40">Based in</div>{studio.city}</div>
          <div><div className="mono mb-1 text-[10px] uppercase tracking-widest text-ink/40">Reach</div><a href={`mailto:${studio.email}`} className="underline hover:text-limedeep">{studio.email}</a></div>
          <div><div className="mono mb-1 text-[10px] uppercase tracking-widest text-ink/40">Follow</div><a href={studio.instagram} target="_blank" rel="noopener noreferrer" className="underline hover:text-limedeep">Instagram ↗</a></div>
        </div>

        {studio.team && studio.team.length > 0 && (
          <div className="mt-16">
            <span className="mono mb-5 inline-block bg-acid px-2 py-1 text-xs uppercase tracking-[0.2em] text-ink">✺ Studio / Team</span>
            <div className="grid gap-3 lg:grid-cols-3">
              {studio.team.map((m) => (
                <div key={m.name} className="flex flex-col border-2 border-ink p-5">
                  <div className="font-display text-2xl leading-none sm:text-3xl">{m.name}</div>
                  {m.role && <div className="mono mt-2 text-[11px] uppercase tracking-widest text-ink/50">{m.role}</div>}
                  {m.bio && <p className="mt-4 text-sm leading-relaxed text-ink/75">{m.bio}</p>}
                  {m.links && m.links.some((l) => l.url) && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {m.links.filter((l) => l.url).map((l) => (
                        <a key={l.label} href={l.url} target="_blank" rel="noopener noreferrer" className="border border-ink px-2 py-1 text-[10px] font-bold uppercase tracking-widest hover:bg-acid">{l.label} ↗</a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
