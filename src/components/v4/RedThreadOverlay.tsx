"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";

import { CHAPTERS } from "@/content/chapters";
import { PLATE_ASSETS } from "@/content/plateCoords";

gsap.registerPlugin(ScrollTrigger);

interface Point {
  x: number;
  y: number;
}

/**
 * Architectural chamfered orthogonal connector between two points.
 * Uses crisp 45-degree drafting bends rather than loose curves.
 */
function buildDraftingSegment(a: Point, b: Point): string {
  const dy = b.y - a.y;
  const dx = b.x - a.x;
  if (Math.abs(dx) < 6) {
    return `L ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
  }
  const midY = a.y + dy * 0.52;
  const chamfer = Math.min(28, Math.abs(dx) * 0.3, Math.abs(dy) * 0.22);
  const dirX = dx > 0 ? 1 : -1;

  return [
    `L ${a.x.toFixed(1)} ${(midY - chamfer).toFixed(1)}`,
    `L ${(a.x + dirX * chamfer).toFixed(1)} ${midY.toFixed(1)}`,
    `L ${(b.x - dirX * chamfer).toFixed(1)} ${midY.toFixed(1)}`,
    `L ${b.x.toFixed(1)} ${(midY + chamfer).toFixed(1)}`,
    `L ${b.x.toFixed(1)} ${b.y.toFixed(1)}`,
  ].join(" ");
}

/**
 * The Red Thread: one continuous scroll-scrubbed crimson SVG stroke connecting
 * the hero Redline Pass into and out of every chapter's hardware plate at the
 * exact measured coordinates where each plate's painted crimson line meets its edge.
 */
export function RedThreadOverlay() {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const [svgData, setSvgData] = useState<{
    width: number;
    height: number;
    d: string;
    nodes: Point[];
  }>({ width: 0, height: 0, d: "", nodes: [] });

  useEffect(() => {
    const host = hostRef.current;
    const parent = host?.parentElement;
    if (!host || !parent) return;

    const computePath = () => {
      const parentRect = parent.getBoundingClientRect();
      if (!parentRect.width || !parentRect.height) return;

      const toLocal = (clientX: number, clientY: number): Point => ({
        x: clientX - parentRect.left,
        y: clientY - parentRect.top,
      });

      const startEl = parent.querySelector<HTMLElement>(
        "[data-red-thread-start]",
      );
      if (!startEl) return;

      const startRect = startEl.getBoundingClientRect();
      let cursor = toLocal(
        startRect.left + startRect.width / 2,
        startRect.top + startRect.height / 2,
      );

      const parts: string[] = [];
      const nodes: Point[] = [cursor];

      for (const chapter of CHAPTERS) {
        const plateEl = parent.querySelector<HTMLElement>(
          `[data-red-thread-plate="${chapter.slug}"]`,
        );
        const coords = PLATE_ASSETS[chapter.slug];
        if (!plateEl || !coords) continue;

        const rect = plateEl.getBoundingClientRect();
        const p1 = toLocal(
          rect.left + coords.redLine.start.x * rect.width,
          rect.top + coords.redLine.start.y * rect.height,
        );
        const p2 = toLocal(
          rect.left + coords.redLine.end.x * rect.width,
          rect.top + coords.redLine.end.y * rect.height,
        );

        // Route into whichever painted red-line endpoint is higher on the page
        const entry = p1.y <= p2.y ? p1 : p2;
        const exit = p1.y <= p2.y ? p2 : p1;

        parts.push(
          `M ${cursor.x.toFixed(1)} ${cursor.y.toFixed(1)} ${buildDraftingSegment(cursor, entry)}`,
        );
        nodes.push(entry, exit);
        cursor = exit;
      }

      // Terminate cleanly at the bottom of #chapters (never slashing through AuthorsNote)
      const chaptersEndEl = parent.querySelector<HTMLElement>(
        "[data-red-thread-chapters-end]",
      );
      if (chaptersEndEl) {
        const endRect = chaptersEndEl.getBoundingClientRect();
        const endPoint = toLocal(
          cursor.x + parentRect.left,
          endRect.bottom - 12,
        );
        parts.push(
          `M ${cursor.x.toFixed(1)} ${cursor.y.toFixed(1)} L ${endPoint.x.toFixed(1)} ${endPoint.y.toFixed(1)}`,
        );
        nodes.push(endPoint);
      }

      setSvgData({
        width: Math.ceil(parentRect.width),
        height: Math.ceil(parentRect.height),
        d: parts.join(" "),
        nodes,
      });
    };

    const raf = window.requestAnimationFrame(computePath);
    const ro =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => computePath())
        : null;
    ro?.observe(parent);

    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(computePath).catch(() => {});
    }

    return () => {
      window.cancelAnimationFrame(raf);
      ro?.disconnect();
    };
  }, []);

  useEffect(() => {
    const pathEl = pathRef.current;
    const parent = hostRef.current?.parentElement;
    if (!pathEl || !parent || !svgData.d) return;

    const totalLen = pathEl.getTotalLength();
    if (!totalLen || !Number.isFinite(totalLen)) return;

    const reducedMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion) {
      pathEl.style.strokeDasharray = "none";
      pathEl.style.strokeDashoffset = "0";
      return;
    }

    pathEl.style.strokeDasharray = `${totalLen}`;
    pathEl.style.strokeDashoffset = `${totalLen}`;

    const chaptersEl = parent.querySelector<HTMLElement>("#chapters");
    const tween = gsap.to(pathEl, {
      strokeDashoffset: 0,
      ease: "none",
      scrollTrigger: {
        trigger: chaptersEl ?? parent,
        start: "top 85%",
        end: "bottom 75%",
        scrub: 0.35,
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [svgData.d]);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 hidden overflow-hidden lg:block"
    >
      {svgData.d ? (
        <svg
          width={svgData.width}
          height={svgData.height}
          viewBox={`0 0 ${svgData.width} ${svgData.height}`}
          fill="none"
          className="block h-full w-full"
        >
          {/* Faint drafting under-guide */}
          <path
            d={svgData.d}
            stroke="rgba(200, 32, 26, 0.14)"
            strokeWidth={1}
            vectorEffect="non-scaling-stroke"
          />
          {/* Scroll-scrubbed live crimson thread */}
          <path
            ref={pathRef}
            d={svgData.d}
            stroke="#c8201a"
            strokeWidth={1.75}
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
          {/* Crisp square registration ticks at plate entry/exit junctions */}
          {svgData.nodes.map((pt, i) => (
            <rect
              key={`${pt.x.toFixed(0)}-${pt.y.toFixed(0)}-${i}`}
              x={pt.x - 2.5}
              y={pt.y - 2.5}
              width={5}
              height={5}
              fill="#c8201a"
            />
          ))}
        </svg>
      ) : null}
    </div>
  );
}
