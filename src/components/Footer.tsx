import Marquee from "./Marquee";
import { getContent } from "@/lib/content";

export default function Footer() {
  const { studio } = getContent();
  return (
    <footer id="contact" className="relative mt-24 bg-ink text-bone">
      <Marquee text="• LET'S MAKE A MESS • TRASHTOPIA STUDIO • ΑΘΗΝΑ • FOLLOW THE DIRT " className="bg-acid py-3 font-display text-2xl text-ink" />
      <div className="grid gap-8 px-4 py-14 lg:grid-cols-3 lg:px-8">
        <div>
          <div className="font-display text-3xl">TRASHTOPIA<span className="text-acid">*</span></div>
          <p className="mt-2 max-w-xs text-sm text-bone/60">{studio.tagline}.</p>
        </div>
        <div className="text-sm">
          <div className="mono mb-2 text-xs uppercase tracking-widest text-bone/40">Reach</div>
          <a href={studio.instagram} target="_blank" rel="noopener noreferrer" className="block hover:text-acid">Instagram ↗</a>
          <a href={`mailto:${studio.email}`} className="block hover:text-acid">{studio.email}</a>
          <span className="block text-bone/60">{studio.city}</span>
        </div>
        <div className="text-sm lg:text-right">
          <div className="mono mb-2 text-xs uppercase tracking-widest text-bone/40">Index</div>
          <a href="/#work" className="block hover:text-acid">Work</a>
          <a href="/publications" className="block hover:text-acid">Publications</a>
          <a href="/#about" className="block hover:text-acid">About</a>
        </div>
      </div>
      <div className="mono px-4 pb-8 text-[10px] uppercase tracking-widest text-bone/30 lg:px-8">
        © {new Date().getFullYear()} Trashtopia Studio — built from dirt, on purpose.
      </div>
    </footer>
  );
}
