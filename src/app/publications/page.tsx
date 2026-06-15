import Marquee from "@/components/Marquee";
import { getContent } from "@/lib/content";

export const dynamic = "force-dynamic";
export const metadata = { title: "Publications — Trashtopia Studio" };

export default function PublicationsPage() {
  const { studio } = getContent();
  const pubs = studio.publications || [];
  return (
    <main className="pt-24">
      <section className="px-4 lg:px-8">
        <span className="mono mb-5 inline-block bg-acid px-2 py-1 text-xs uppercase tracking-[0.2em] text-ink">✺ Index</span>
        <h1 className="font-display text-[18vw] leading-[0.85] lg:text-[12vw]">PUBLI&shy;CATIONS</h1>
      </section>

      <Marquee text="• PRESS • EXHIBITIONS • FEATURES • TRASHTOPIA STUDIO • FOLLOW THE DIRT " className="mt-10 border-y-4 border-ink bg-acid py-3 font-display text-2xl text-ink" reverse />

      <section className="px-4 py-12 lg:px-8">
        {pubs.length === 0 ? (
          <p className="mono text-sm text-ink/50">No publications yet.</p>
        ) : (
          <div className="border-t-2 border-ink">
            {pubs.map((p, i) => (
              <div key={i} className="grid grid-cols-1 gap-2 border-b-2 border-ink/15 py-6 sm:grid-cols-[140px_1fr_auto] sm:items-center sm:gap-6">
                <span className="mono text-xs uppercase tracking-widest text-ink/50">{p.date}</span>
                <div>
                  <h2 className="font-display text-3xl leading-[0.95] sm:text-4xl">{p.title}</h2>
                  {p.outlet && <p className="mono mt-1 text-xs uppercase tracking-widest text-ink/50">{p.outlet}</p>}
                </div>
                {p.url ? (
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="w-fit border-2 border-ink px-4 py-2 text-xs font-bold uppercase tracking-widest hover:bg-acid">View ↗</a>
                ) : (
                  <span className="mono text-xs uppercase tracking-widest text-ink/30">—</span>
                )}
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
