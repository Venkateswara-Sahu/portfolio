"use client";

import { ArrowDownToLine } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { SITE_LINKS, SITE_META } from "@/content/chapters";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isHome = pathname === "/";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-[var(--paper)] transition-colors duration-200 ${
        scrolled
          ? "border-b-2 border-[var(--ink)]"
          : "border-b border-[var(--rule)]"
      }`}
    >
      <div className="editorial-container flex h-[4.25rem] items-center justify-between gap-2 sm:h-[4.5rem] sm:gap-4">
        {isHome ? (
          <a
            href="#top"
            aria-label="Venkateswara Sahu, home"
            className="group inline-flex min-h-[2.75rem] shrink-0 items-center gap-2.5 whitespace-nowrap text-[var(--ink)] transition-colors hover:text-[var(--redline)]"
          >
            <span aria-hidden="true" className="vs-badge shrink-0">
              {SITE_META.mark}
            </span>
            <span className="font-display text-[0.84rem] font-bold uppercase tracking-[0.04em] sm:text-[0.92rem]">
              {scrolled ? (
                SITE_META.volume
              ) : (
                <>
                  {SITE_META.firstName}
                  <span className="hidden min-[440px]:inline">
                    {" "}
                    {SITE_META.lastName}
                  </span>
                </>
              )}
            </span>
            {scrolled ? (
              <span className="hidden font-mono-label uppercase tracking-[0.1em] text-[var(--graphite)] md:inline">
                · {SITE_META.fullName}
              </span>
            ) : null}
          </a>
        ) : (
          <Link
            href="/"
            aria-label="Venkateswara Sahu, home"
            className="group inline-flex min-h-[2.75rem] shrink-0 items-center gap-2.5 whitespace-nowrap text-[var(--ink)] transition-colors hover:text-[var(--redline)]"
          >
            <span aria-hidden="true" className="vs-badge shrink-0">
              {SITE_META.mark}
            </span>
            <span className="font-display text-[0.84rem] font-bold uppercase tracking-[0.04em] sm:text-[0.92rem]">
              {scrolled ? (
                SITE_META.volume
              ) : (
                <>
                  {SITE_META.firstName}
                  <span className="hidden min-[440px]:inline">
                    {" "}
                    {SITE_META.lastName}
                  </span>
                </>
              )}
            </span>
            {scrolled ? (
              <span className="hidden font-mono-label uppercase tracking-[0.1em] text-[var(--graphite)] md:inline">
                · {SITE_META.fullName}
              </span>
            ) : null}
          </Link>
        )}

        <nav
          aria-label="Primary"
          className="flex shrink-0 items-center gap-3 font-mono-label uppercase tracking-[0.08em] text-[var(--graphite)] sm:gap-7"
        >
          {isHome ? (
            <a href="#contents" className="editorial-link text-[var(--ink)]">
              Chapters
            </a>
          ) : (
            <Link
              href="/#contents"
              className="editorial-link text-[var(--ink)]"
            >
              Chapters
            </Link>
          )}
          {isHome ? (
            <a href="#author" className="editorial-link hidden sm:inline-flex">
              Author
            </a>
          ) : (
            <Link
              href="/#author"
              className="editorial-link hidden sm:inline-flex"
            >
              Author
            </Link>
          )}
          <a
            href={SITE_LINKS.resume}
            target="_blank"
            rel="noreferrer"
            className="editorial-link text-[var(--redline)]"
          >
            <span>Résumé</span>
            <ArrowDownToLine size={13} aria-hidden="true" />
          </a>
          <a
            href="#contact"
            className="editorial-link hidden text-[var(--ink)] md:inline-flex"
          >
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}
