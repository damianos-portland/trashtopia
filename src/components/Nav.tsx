import Link from "next/link";
import { getContent } from "@/lib/content";

export default function Nav() {
  const { studio } = getContent();
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav className="flex items-center justify-between px-4 py-4 lg:px-8">
        <Link href="/" className="font-display text-xl leading-none tracking-tight text-ink">
          TRASHTOPIA<span className="text-limedeep">*</span>
        </Link>
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest">
          <Link href="/#work" className="rounded-full bg-ink px-3 py-1.5 text-bone hover:bg-limedeep">Work</Link>
          <Link href="/publications" className="hidden px-2 py-1.5 text-ink hover:text-limedeep sm:inline">Publications</Link>
          <Link href="/#about" className="hidden px-2 py-1.5 text-ink hover:text-limedeep sm:inline">About</Link>
          <a href={studio.instagram} target="_blank" rel="noopener noreferrer" className="px-2 py-1.5 text-ink hover:text-limedeep">IG ↗</a>
        </div>
      </nav>
    </header>
  );
}
