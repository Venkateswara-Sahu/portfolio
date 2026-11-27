"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useCallback, useEffect, useRef, useState } from "react";

gsap.registerPlugin(ScrollTrigger);

interface HalftoneWipeStageProps {
  assembledSrc: string;
  explodedSrc: string;
  assembledAlt: string;
  explodedAlt: string;
  width?: number;
  height?: number;
  chapterCode: string;
  title: string;
}

const VERT_SRC = `#version 300 es
precision highp float;
out vec2 vUv;
void main() {
  // Single fullscreen clip-space triangle via gl_VertexID (zero VBOs)
  vec2 pos = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  vUv = vec2(pos.x, 1.0 - pos.y);
  gl_Position = vec4(pos * 2.0 - 1.0, 0.0, 1.0);
}
`;

const FRAG_SRC = `#version 300 es
precision highp float;

uniform sampler2D uAssembled;
uniform sampler2D uExploded;
uniform float uProgress;
uniform vec2 uResolution;

in vec2 vUv;
out vec4 fragColor;

void main() {
  float p = clamp(uProgress, 0.0, 1.0);
  float swell = sin(p * 3.14159265);

  // Subtle vertical drafting sheet lift on the exploded plate
  vec2 uvA = clamp(vUv + vec2(0.0, p * 0.012), 0.001, 0.999);
  vec2 uvB = clamp(vUv - vec2(0.0, (1.0 - p) * 0.012), 0.001, 0.999);

  // 45-degree rotated Ben-Day manga screentone grid
  float c = 0.70710678;
  mat2 rot45 = mat2(c, -c, c, c);
  vec2 px = rot45 * gl_FragCoord.xy;
  vec2 cell = fract(px / 7.0) - 0.5;
  float dotPattern = length(cell) * 1.38;

  // Diagonal ink-flood sweep across the plate
  float sweep = (vUv.x * 0.36 + (1.0 - vUv.y) * 0.64);
  float edge = p * 1.48 - sweep * 0.48;
  float reveal = smoothstep(dotPattern * 0.44 - 0.05, dotPattern * 0.44 + 0.05, edge);

  // Razor-thin crimson print-registration flash along the active tear-down seam
  float seam = exp(-pow((edge - 0.22) * 15.0, 2.0)) * swell * 0.42;

  vec3 colA = texture(uAssembled, uvA).rgb;
  vec3 colB = texture(uExploded, uvB).rgb;
  vec3 color = mix(colA, colB, reveal);
  color = mix(color, vec3(0.784, 0.125, 0.102), seam);

  fragColor = vec4(color, 1.0);
}
`;

function compileShader(
  gl: WebGL2RenderingContext,
  type: number,
  source: string,
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function createTexture(
  gl: WebGL2RenderingContext,
  image: HTMLImageElement,
): WebGLTexture | null {
  const tex = gl.createTexture();
  if (!tex) return null;
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 0);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
  return tex;
}

/**
 * Single raw WebGL2 fullscreen-triangle halftone-wipe stage (zero Three.js bundle weight).
 * Scrubs smoothly from the assembled hardware plate to its exploded tear-down twin on scroll,
 * with render-on-demand drawing, DPR capped at 1.5, IntersectionObserver pausing, and an
 * accessible Assembled / Exploded manual toggle.
 */
export function HalftoneWipeStage({
  assembledSrc,
  explodedSrc,
  assembledAlt,
  explodedAlt,
  width = 1200,
  height = 896,
  chapterCode,
  title,
}: HalftoneWipeStageProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [webglReady, setWebglReady] = useState(false);
  const [mode, setMode] = useState<"scroll" | "assembled" | "exploded">("scroll");
  const [progressPct, setProgressPct] = useState(0);

  const progressRef = useRef(0);
  const modeRef = useRef<"scroll" | "assembled" | "exploded">("scroll");
  const inViewRef = useRef(true);
  const renderFnRef = useRef<(() => void) | null>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  const setProgressAndDraw = useCallback((nextProgress: number) => {
    const clamped = Math.min(1, Math.max(0, nextProgress));
    progressRef.current = clamped;
    const pct = Math.round(clamped * 100);
    setProgressPct((prev) => (prev === pct ? prev : pct));
    if (inViewRef.current) {
      renderFnRef.current?.();
    }
  }, []);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const canvas = canvasRef.current;
    if (!wrapper || !canvas) return;

    const reducedMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    const gl = canvas.getContext("webgl2", {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      preserveDrawingBuffer: false,
      powerPreference: "default",
    });
    if (!gl) return;

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      return;
    }

    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    gl.useProgram(program);

    const uAssembled = gl.getUniformLocation(program, "uAssembled");
    const uExploded = gl.getUniformLocation(program, "uExploded");
    const uProgress = gl.getUniformLocation(program, "uProgress");
    const uResolution = gl.getUniformLocation(program, "uResolution");

    let texA: WebGLTexture | null = null;
    let texB: WebGLTexture | null = null;
    let disposed = false;

    const draw = () => {
      if (disposed || !texA || !texB) return;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.useProgram(program);
      gl.bindVertexArray(vao);

      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, texA);
      gl.uniform1i(uAssembled, 0);

      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, texB);
      gl.uniform1i(uExploded, 1);

      gl.uniform1f(uProgress, progressRef.current);
      gl.uniform2f(uResolution, canvas.width, canvas.height);

      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    renderFnRef.current = draw;

    const resize = () => {
      if (disposed) return;
      const rect = wrapper.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const nextW = Math.max(1, Math.round(rect.width * dpr));
      const nextH = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== nextW || canvas.height !== nextH) {
        canvas.width = nextW;
        canvas.height = nextH;
      }
      draw();
    };
    resize();

    const ro =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(resize) : null;
    ro?.observe(wrapper);

    const io =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            ([entry]) => {
              const visible = entry?.isIntersecting ?? true;
              inViewRef.current = visible;
              if (visible) draw();
            },
            { threshold: 0.01 },
          )
        : null;
    io?.observe(wrapper);

    const imgA = new Image();
    const imgB = new Image();
    imgA.decoding = "async";
    imgB.decoding = "async";

    let loadedA = false;
    let loadedB = false;

    const maybeFinishLoad = () => {
      if (disposed || !loadedA || !loadedB) return;
      texA = createTexture(gl, imgA);
      texB = createTexture(gl, imgB);
      if (texA && texB) {
        setWebglReady(true);
        resize();
      }
    };

    imgA.onload = () => {
      loadedA = true;
      maybeFinishLoad();
    };
    imgB.onload = () => {
      loadedB = true;
      maybeFinishLoad();
    };
    imgA.src = assembledSrc;
    imgB.src = explodedSrc;

    // Scroll-scrubbed tear-down between assembled (0) and exploded (1)
    const trigger = ScrollTrigger.create({
      trigger: wrapper,
      start: "top 68%",
      end: "bottom 32%",
      scrub: true,
      onUpdate: (self) => {
        if (modeRef.current !== "scroll") return;
        setProgressAndDraw(self.progress);
      },
    });

    return () => {
      disposed = true;
      tweenRef.current?.kill();
      trigger.kill();
      ro?.disconnect();
      io?.disconnect();
      renderFnRef.current = null;
      if (texA) gl.deleteTexture(texA);
      if (texB) gl.deleteTexture(texB);
      if (vao) gl.deleteVertexArray(vao);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [assembledSrc, explodedSrc, setProgressAndDraw]);

  const animateTo = (target: number, nextMode: "assembled" | "exploded") => {
    modeRef.current = nextMode;
    setMode(nextMode);
    tweenRef.current?.kill();

    const reducedMotion =
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion || !webglReady) {
      setProgressAndDraw(target);
      return;
    }

    const proxy = { value: progressRef.current };
    tweenRef.current = gsap.to(proxy, {
      value: target,
      duration: 0.72,
      ease: "expo.out",
      onUpdate: () => setProgressAndDraw(proxy.value),
    });
  };

  const resetToScroll = () => {
    modeRef.current = "scroll";
    setMode("scroll");
  };

  const showingExplodedFallback = mode === "exploded" || progressPct >= 50;

  return (
    <figure className="mt-10 sm:mt-12">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3 font-mono-label uppercase tracking-[0.12em] text-[var(--graphite)]">
          <span className="text-[var(--redline)]">
            {chapterCode} · Tear-Down Plate
          </span>
          <span aria-hidden="true">/</span>
          <span>
            {mode === "scroll"
              ? `Scroll Scrub · ${progressPct}% Exploded`
              : mode === "exploded"
                ? "Exploded View"
                : "Assembled View"}
          </span>
        </div>

        <div
          role="group"
          aria-label={`Inspect ${title} plate assembly state`}
          className="flex items-center gap-1.5"
        >
          <button
            type="button"
            onClick={() => animateTo(0, "assembled")}
            aria-pressed={mode === "assembled"}
            className={`font-mono-label min-h-[2.75rem] border px-3 uppercase tracking-[0.1em] transition-colors ${
              mode === "assembled"
                ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--paper)]"
                : "border-[var(--rule-strong)] bg-[var(--paper)] text-[var(--ink)] hover:border-[var(--redline)] hover:text-[var(--redline)]"
            }`}
          >
            Assembled
          </button>
          <button
            type="button"
            onClick={() => animateTo(1, "exploded")}
            aria-pressed={mode === "exploded"}
            className={`font-mono-label min-h-[2.75rem] border px-3 uppercase tracking-[0.1em] transition-colors ${
              mode === "exploded"
                ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--paper)]"
                : "border-[var(--rule-strong)] bg-[var(--paper)] text-[var(--ink)] hover:border-[var(--redline)] hover:text-[var(--redline)]"
            }`}
          >
            Exploded
          </button>
          {mode !== "scroll" ? (
            <button
              type="button"
              onClick={resetToScroll}
              className="font-mono-label min-h-[2.75rem] border border-[var(--rule)] bg-[var(--paper-deep)] px-2.5 uppercase tracking-[0.08em] text-[var(--graphite)] hover:border-[var(--ink)] hover:text-[var(--ink)]"
            >
              Auto
            </button>
          ) : null}
        </div>
      </div>

      {/* Exact 4:3 frame — zero loupe or hardware cropping */}
      <div
        ref={wrapperRef}
        className="manga-panel panel-tone-shadow relative aspect-[4/3] w-full overflow-hidden bg-[var(--paper)]"
      >
        {/* Pristine SSR / reduced-motion / fallback image */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={showingExplodedFallback ? explodedSrc : assembledSrc}
          alt={showingExplodedFallback ? explodedAlt : assembledAlt}
          width={width}
          height={height}
          className={`h-full w-full object-contain transition-opacity duration-200 ${
            webglReady ? "opacity-0" : "opacity-100"
          }`}
        />

        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 block h-full w-full ${
            webglReady ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Honesty stamp — distinguishes generated hardware editorial plate from raw system capture */}
        <div className="pointer-events-none absolute bottom-3 left-3 border border-[var(--ink)] bg-[var(--paper)] px-2.5 py-1 font-mono-label uppercase tracking-[0.1em] text-[var(--ink)]">
          Illustration · Not system output
        </div>

        {/* Hairline progress meter along bottom inside border */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-[var(--rule)]"
        >
          <div
            className="h-full bg-[var(--redline-stroke)]"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-3 font-mono-label text-[var(--graphite)]">
        <span>
          {showingExplodedFallback ? explodedAlt : assembledAlt}
        </span>
        <span className="uppercase tracking-[0.1em] text-[var(--redline)]">
          Halftone Wipe · 4:3 Uncropped
        </span>
      </figcaption>
    </figure>
  );
}
