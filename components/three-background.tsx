"use client";

import { useEffect, useRef } from "react";

/**
 * Dot-matrix halftone background inspired by hawk.trade.
 *
 * A fixed grid of evenly-spaced dots covers the viewport.
 * A layered simplex noise field controls each dot's radius,
 * producing thick flowing ribbon/wave shapes that drift slowly.
 */

const F2 = 0.5 * (Math.sqrt(3) - 1);
const G2 = (3 - Math.sqrt(3)) / 6;

function buildPerm(seed: number): Uint8Array {
  const p = new Uint8Array(256);
  for (let i = 0; i < 256; i++) p[i] = i;
  let s = seed;
  for (let i = 255; i > 0; i--) {
    s = (s * 16807) % 2147483647;
    const j = s % (i + 1);
    [p[i], p[j]] = [p[j], p[i]];
  }
  const perm = new Uint8Array(512);
  for (let i = 0; i < 512; i++) perm[i] = p[i & 255];
  return perm;
}

const GRAD = [
  [1, 1],
  [-1, 1],
  [1, -1],
  [-1, -1],
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
];

function noise2D(perm: Uint8Array, x: number, y: number): number {
  const s = (x + y) * F2;
  const i = Math.floor(x + s);
  const j = Math.floor(y + s);
  const t = (i + j) * G2;
  const x0 = x - (i - t);
  const y0 = y - (j - t);
  const i1 = x0 > y0 ? 1 : 0;
  const j1 = 1 - i1;
  const x1 = x0 - i1 + G2;
  const y1 = y0 - j1 + G2;
  const x2 = x0 - 1 + 2 * G2;
  const y2 = y0 - 1 + 2 * G2;
  const ii = i & 255;
  const jj = j & 255;

  let n = 0;
  let ti = 0.5 - x0 * x0 - y0 * y0;
  if (ti > 0) {
    ti *= ti;
    const g = GRAD[perm[ii + perm[jj]] % 8];
    n += ti * ti * (g[0] * x0 + g[1] * y0);
  }
  ti = 0.5 - x1 * x1 - y1 * y1;
  if (ti > 0) {
    ti *= ti;
    const g = GRAD[perm[ii + i1 + perm[jj + j1]] % 8];
    n += ti * ti * (g[0] * x1 + g[1] * y1);
  }
  ti = 0.5 - x2 * x2 - y2 * y2;
  if (ti > 0) {
    ti *= ti;
    const g = GRAD[perm[ii + 1 + perm[jj + 1]] % 8];
    n += ti * ti * (g[0] * x2 + g[1] * y2);
  }
  return 70 * n;
}

export default function ThreeBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const perm = buildPerm(42);
    let raf: number;
    let time = 0;

    const spacing = 8;
    const maxR = 2.8;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      raf = requestAnimationFrame(draw);
      time += 0.0008;

      const dpr = Math.min(window.devicePixelRatio, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.scale(dpr, dpr);

      ctx.fillStyle = "#fff";

      const cols = Math.ceil(w / spacing) + 1;
      const rows = Math.ceil(h / spacing) + 1;

      for (let row = 0; row < rows; row++) {
        const y = row * spacing;
        for (let col = 0; col < cols; col++) {
          const x = col * spacing;

          const scale1 = 0.003;
          const scale2 = 0.006;
          const scale3 = 0.0015;

          const n1 = noise2D(
            perm,
            x * scale1 + time * 1.2,
            y * scale1 + time * 0.8,
          );
          const n2 = noise2D(
            perm,
            x * scale2 - time * 0.6,
            y * scale2 + time * 0.4 + 50,
          );
          const n3 = noise2D(
            perm,
            x * scale3 + 200,
            y * scale3 + time * 0.3 + 200,
          );

          const v = n1 * 0.55 + n2 * 0.3 + n3 * 0.35;
          const band = Math.abs(v);
          const threshold = 0.18;

          if (band < threshold) {
            const t = 1 - band / threshold;
            const r = maxR * t * t;

            const fx = Math.min(x / 120, 1, (w - x) / 120);
            const fy = Math.min(y / 120, 1, (h - y) / 120);
            const fade = fx * fy;

            if (r > 0.3 && fade > 0.01) {
              ctx.globalAlpha = (0.12 + 0.13 * t) * fade;
              ctx.beginPath();
              ctx.arc(x, y, r, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
      }

      ctx.globalAlpha = 1;
    };

    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 0 }}
    />
  );
}
