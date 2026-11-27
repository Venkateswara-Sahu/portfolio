import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="flex min-h-[75svh] items-center pt-28 pb-24"
    >
      <div className="editorial-container">
        <div className="manga-panel panel-tone-shadow max-w-[44rem] bg-[var(--paper-tint)] p-8 sm:p-12">
          <p className="font-mono-label m-0 uppercase tracking-[0.14em] text-[var(--redline)]">
            404 · Cross-Footing Mismatch
          </p>
          <h1 className="font-compressed mt-3 text-[clamp(2.8rem,7vw,5.5rem)] font-black uppercase leading-[0.88] tracking-[-0.025em] text-[var(--ink)]">
            <span className="text-[var(--redline)]">Σ!</span> Chapter not found.
          </h1>
          <p className="mt-4 max-w-[34rem] text-[1.02rem] leading-[1.65] text-[var(--graphite)]">
            The requested route does not exist in Vol. 1. Every verified chapter
            is indexed on the cover spread.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/"
              className="inline-flex min-h-[2.75rem] items-center gap-2 border-2 border-[var(--ink)] bg-[var(--ink)] px-5 font-mono-label font-medium uppercase tracking-[0.1em] text-[var(--paper)] transition-colors hover:border-[var(--redline)] hover:bg-[var(--redline)]"
            >
              <ArrowLeft size={14} aria-hidden="true" />
              <span>Return to Vol. 1</span>
            </Link>
            <Link
              href="/#contents"
              className="inline-flex min-h-[2.75rem] items-center border-2 border-[var(--ink)] bg-[var(--paper)] px-5 font-mono-label uppercase tracking-[0.1em] text-[var(--ink)] transition-colors hover:border-[var(--redline)] hover:text-[var(--redline)]"
            >
              Browse Five Chapters
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
