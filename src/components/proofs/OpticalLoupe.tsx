"use client";
/* eslint-disable @next/next/no-img-element */

import type { KeyboardEvent, PointerEvent, ReactNode } from "react";
import { useCallback, useEffect, useRef, useState } from "react";

export interface OpticalLoupeProps {
  src: string;
  rawSrc?: string;
  alt: string;
  width: number;
  height: number;
  illustrationBadge?: boolean;
  badgeText?: string;
  zoom?: number;
  className?: string;
  imgClassName?: string;
  caption?: string;
  priority?: boolean;
  children?: ReactNode;
}

const LENS_W = 192;
const LENS_H = 128;

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function OpticalLoupe({
  src,
  rawSrc,
  alt,
  width,
  height,
  illustrationBadge = false,
  badgeText = "ILLUSTRATION · not system output",
  zoom = 2,
  className = "",
  imgClassName = "",
  caption,
  priority = false,
  children,
}: OpticalLoupeProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [pos, setPos] = useState({ nx: 0.5, ny: 0.5 });
  const [frameSize, setFrameSize] = useState({ w: 0, h: 0 });
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarseMq = window.matchMedia("(pointer: coarse)");
    const update = () => {
      setReducedMotion(mq.matches);
      setIsTouch(coarseMq.matches);
    };
    update();
    mq.addEventListener("change", update);
    coarseMq.addEventListener("change", update);
    return () => {
      mq.removeEventListener("change", update);
      coarseMq.removeEventListener("change", update);
    };
  }, []);

  const syncFrameSize = useCallback(() => {
    const el = frameRef.current;
    if (!el) return null;
    const rect = el.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      setFrameSize({ w: rect.width, h: rect.height });
    }
    return rect;
  }, []);

  const handlePointerEnter = useCallback(
    (e: PointerEvent<HTMLDivElement>) => {
      if (e.pointerType === "touch") return;
      const rect = syncFrameSize();
      if (!rect || rect.width === 0 || rect.height === 0) return;
      setPos({
        nx: clamp((e.clientX - rect.left) / rect.width, 0, 1),
        ny: clamp((e.clientY - rect.top) / rect.height, 0, 1),
      });
      setActive(true);
    },
    [syncFrameSize],
  );

  const handlePointerMove = useCallback(
    (e: PointerEvent<HTMLDivElement>) => {
      if (e.pointerType === "touch") return;
      const rect = frameRef.current?.getBoundingClientRect();
      if (!rect || rect.width === 0 || rect.height === 0) return;
      if (frameSize.w !== rect.width || frameSize.h !== rect.height) {
        setFrameSize({ w: rect.width, h: rect.height });
      }
      setPos({
        nx: clamp((e.clientX - rect.left) / rect.width, 0, 1),
        ny: clamp((e.clientY - rect.top) / rect.height, 0, 1),
      });
      if (!active) setActive(true);
    },
    [active, frameSize.h, frameSize.w],
  );

  const handlePointerLeave = useCallback((e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    setActive(false);
  }, []);

  const handlePointerDown = useCallback(
    (e: PointerEvent<HTMLDivElement>) => {
      if (e.pointerType !== "touch") return;
      const rect = syncFrameSize();
      if (!rect || rect.width === 0 || rect.height === 0) return;
      setPos({
        nx: clamp((e.clientX - rect.left) / rect.width, 0, 1),
        ny: clamp((e.clientY - rect.top) / rect.height, 0, 1),
      });
      setActive((prev) => !prev);
    },
    [syncFrameSize],
  );

  const handleFocus = useCallback(() => {
    syncFrameSize();
  }, [syncFrameSize]);

  const handleBlur = useCallback(() => {
    setActive(false);
  }, []);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent<HTMLDivElement>) => {
      const step = e.shiftKey ? 0.1 : 0.04;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        syncFrameSize();
        setActive(true);
        setPos((p) => ({ ...p, nx: clamp(p.nx + step, 0, 1) }));
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        syncFrameSize();
        setActive(true);
        setPos((p) => ({ ...p, nx: clamp(p.nx - step, 0, 1) }));
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        syncFrameSize();
        setActive(true);
        setPos((p) => ({ ...p, ny: clamp(p.ny + step, 0, 1) }));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        syncFrameSize();
        setActive(true);
        setPos((p) => ({ ...p, ny: clamp(p.ny - step, 0, 1) }));
      } else if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        syncFrameSize();
        setActive((prev) => !prev);
      } else if (e.key === "Escape") {
        setActive(false);
      }
    },
    [syncFrameSize],
  );

  const pixelX = Math.round(pos.nx * width);
  const pixelY = Math.round(pos.ny * height);
  const lensSrc = rawSrc ?? src;

  const lensW = frameSize.w > 0 ? Math.min(LENS_W, frameSize.w * 0.62) : LENS_W;
  const lensH =
    frameSize.h > 0 ? Math.min(LENS_H, frameSize.h * 0.56) : LENS_H;

  const targetX = pos.nx * frameSize.w;
  const targetY = pos.ny * frameSize.h;
  const lensLeft = clamp(targetX - lensW / 2, 6, Math.max(6, frameSize.w - lensW - 6));
  const lensTop = clamp(targetY - lensH / 2, 6, Math.max(6, frameSize.h - lensH - 6));

  const bgW = frameSize.w * zoom;
  const bgH = frameSize.h * zoom;
  const bgX = lensW / 2 - pos.nx * bgW;
  const bgY = lensH / 2 - pos.ny * bgH;

  return (
    <figure className={`relative m-0 ${className}`}>
      <div
        ref={frameRef}
        tabIndex={0}
        role="region"
        aria-label={`Optical loupe inspector: ${alt}. Hover or press Arrow keys to inspect at ${zoom.toFixed(1)}x magnification.`}
        onPointerEnter={handlePointerEnter}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onPointerDown={handlePointerDown}
        onFocus={handleFocus}
        onBlur={handleBlur}
        onKeyDown={handleKeyDown}
        className="group relative select-none overflow-hidden border-[2.5px] border-[var(--ink,#0E0E0D)] bg-[var(--paper-deep,#EAE4D7)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--redline,#B8301F)]"
        style={{
          cursor: active ? "crosshair" : "zoom-in",
          aspectRatio: `${width} / ${height}`,
        }}
      >
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          draggable={false}
          className={`block h-full w-full object-contain ${imgClassName}`}
        />

        {children}

        {/* Subtle non-photo blue corner registration ticks (decorative only) */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-2 left-2 h-3 w-3 border-t border-l border-[var(--nonphoto,#8FB9DB)]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-2 bottom-2 h-3 w-3 border-r border-b border-[var(--nonphoto,#8FB9DB)]"
        />

        {/* Top-right mono cue */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-2 right-2 border border-[var(--ink,#0E0E0D)] bg-[var(--paper,#F3EFE6)] px-2 py-0.5 font-mono text-[12px] leading-tight tracking-[0.04em] text-[var(--ink,#0E0E0D)]"
        >
          {active
            ? `x ${pixelX} y ${pixelY} · ${zoom.toFixed(1)}×`
            : isTouch
              ? `${zoom.toFixed(1)}× LOUPE · TAP TO INSPECT`
              : `${zoom.toFixed(1)}× LOUPE · HOVER / ARROWS`}
        </div>

        {/* Honest illustration stamp */}
        {illustrationBadge && (
          <div className="pointer-events-none absolute bottom-2 left-2 inline-flex items-center gap-1.5 border border-[var(--ink,#0E0E0D)] bg-[var(--paper,#F3EFE6)] px-2 py-0.5 font-mono text-[12px] leading-tight tracking-[0.04em] text-[var(--ink,#0E0E0D)]">
            <span
              aria-hidden="true"
              className="inline-block h-2 w-2 bg-[var(--redline,#B8301F)]"
            />
            <span>{badgeText}</span>
          </div>
        )}

        {/* Active 2x rectangular loupe frame */}
        {active && frameSize.w > 0 && frameSize.h > 0 && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute z-20 border-[1.5px] border-[var(--ink,#0E0E0D)] bg-[var(--paper,#F3EFE6)]"
            style={{
              width: `${lensW}px`,
              height: `${lensH}px`,
              transform: `translate3d(${lensLeft}px, ${lensTop}px, 0)`,
              top: 0,
              left: 0,
              transition: reducedMotion ? "none" : "opacity 90ms linear",
            }}
          >
            <div className="relative h-full w-full overflow-hidden">
              <img
                src={lensSrc}
                alt=""
                width={width}
                height={height}
                draggable={false}
                className="pointer-events-none absolute top-0 left-0 max-w-none select-none"
                style={{
                  width: `${bgW}px`,
                  height: `${bgH}px`,
                  transform: `translate3d(${bgX}px, ${bgY}px, 0)`,
                }}
              />
              {/* Precision crimson crosshair reticle */}
              <div className="absolute inset-x-0 top-1/2 h-px bg-[var(--redline,#B8301F)] opacity-75" />
              <div className="absolute inset-y-0 left-1/2 w-px bg-[var(--redline,#B8301F)] opacity-75" />
              <div className="absolute top-1/2 left-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 border border-[var(--redline,#B8301F)]" />
            </div>

            {/* Coordinate strip pinned to lens */}
            <div className="absolute -bottom-[22px] left-[-1.5px] whitespace-nowrap border border-[var(--ink,#0E0E0D)] bg-[var(--ink,#0E0E0D)] px-1.5 py-0.5 font-mono text-[12px] leading-none text-[var(--paper,#F3EFE6)]">
              x {pixelX} y {pixelY} · {zoom.toFixed(1)}×
              {rawSrc ? " · RAW" : ""}
            </div>
          </div>
        )}
      </div>

      {/* Screen-reader live coordinate announcement */}
      <span className="sr-only" aria-live="polite">
        {active
          ? `Inspecting coordinates x ${pixelX}, y ${pixelY} at ${zoom.toFixed(1)}x.`
          : ""}
      </span>

      {caption && (
        <figcaption className="mt-2 border-l-2 border-[var(--ink,#0E0E0D)] pl-3 font-mono text-[12px] leading-relaxed text-[var(--graphite,#57534B)]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
