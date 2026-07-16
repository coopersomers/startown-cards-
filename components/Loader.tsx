'use client';

/**
 * Loading screen: a field of star particles converges into the
 * Star Town sigil while the counter runs to 100, then the curtain
 * fades. Shown once per session; skippable; skipped entirely under
 * reduced motion.
 */

import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from './Providers';

const MIN_MS = 2100;

type Phase = 'idle' | 'run' | 'done';

/** Five-pointed star outline sampled into particle targets. */
function starTargets(count: number, cx: number, cy: number, r: number) {
  const pts: { x: number; y: number }[] = [];
  const spikes = 5;
  const verts: { x: number; y: number }[] = [];
  for (let i = 0; i < spikes * 2; i++) {
    const rad = i % 2 === 0 ? r : r * 0.42;
    const a = (i * Math.PI) / spikes - Math.PI / 2;
    verts.push({ x: cx + Math.cos(a) * rad, y: cy + Math.sin(a) * rad });
  }
  for (let i = 0; i < count; i++) {
    const f = (i / count) * verts.length;
    const seg = Math.floor(f) % verts.length;
    const t = f % 1;
    const a = verts[seg];
    const b = verts[(seg + 1) % verts.length];
    pts.push({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
  }
  return pts;
}

export default function Loader() {
  const [phase, setPhase] = useState<Phase>('idle');
  const [pct, setPct] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  /* Decide whether to show the intro (client only). */
  useEffect(() => {
    if (prefersReducedMotion() || sessionStorage.getItem('stc-intro')) return;
    setPhase('run');
  }, []);

  /* Run the particle assembly once the canvas exists. */
  useEffect(() => {
    if (phase !== 'run') return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    document.documentElement.style.overflow = 'hidden';
    const ctx = canvas.getContext('2d')!;
    const dpr = Math.min(devicePixelRatio, 2);
    const w = (canvas.width = innerWidth * dpr);
    const h = (canvas.height = innerHeight * dpr);

    const N = 340;
    const targets = starTargets(N, w / 2, h / 2 - 30 * dpr, Math.min(w, h) * 0.17);
    const parts = Array.from({ length: N }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      tx: targets[i].x,
      ty: targets[i].y,
      s: (Math.random() * 1.6 + 0.6) * dpr,
      hue: Math.random(),
    }));

    const start = performance.now();
    let raf = 0;

    const finish = () => {
      sessionStorage.setItem('stc-intro', '1');
      document.documentElement.style.overflow = '';
      setPhase('done');
    };

    const tick = (now: number) => {
      const elapsed = now - start;
      const p = Math.min(1, elapsed / MIN_MS);
      setPct(Math.floor(p * 100));

      ctx.clearRect(0, 0, w, h);
      const pull = 0.03 + p * 0.12;
      for (const pt of parts) {
        pt.x += (pt.tx - pt.x) * pull;
        pt.y += (pt.ty - pt.y) * pull;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.s, 0, Math.PI * 2);
        ctx.fillStyle =
          pt.hue < 0.2
            ? `rgba(245,197,24,${0.4 + p * 0.6})`
            : pt.hue < 0.55
              ? `rgba(167,139,250,${0.35 + p * 0.6})`
              : `rgba(103,232,249,${0.35 + p * 0.6})`;
        ctx.fill();
      }

      if (elapsed < MIN_MS + 350) raf = requestAnimationFrame(tick);
      else finish();
    };

    raf = requestAnimationFrame(tick);
    const skip = () => finish();
    window.addEventListener('keydown', skip, { once: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('keydown', skip);
      document.documentElement.style.overflow = '';
    };
  }, [phase]);

  if (phase === 'idle') return null;

  return (
    <div
      aria-hidden={phase === 'done'}
      className={`fixed inset-0 z-[300] flex flex-col items-center justify-center bg-space transition-[opacity,visibility] duration-700 ease-expo ${
        phase === 'done' ? 'invisible opacity-0' : 'opacity-100'
      }`}
    >
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      <div className="relative z-10 mt-56 flex flex-col items-center gap-4">
        <p className="font-display text-xs uppercase tracking-[0.5em] text-mist">
          Star Town Cards
        </p>
        <p className="font-display text-4xl text-star tabular-nums">
          {String(pct).padStart(2, '0')}
          <span className="text-cyan">%</span>
        </p>
        <p className="text-[0.65rem] uppercase tracking-[0.3em] text-mist-dim">
          Charting the universe
        </p>
        <button
          onClick={() => {
            sessionStorage.setItem('stc-intro', '1');
            document.documentElement.style.overflow = '';
            setPhase('done');
          }}
          className="mt-2 cursor-pointer text-[0.65rem] uppercase tracking-[0.25em] text-mist-dim underline-offset-4 transition-colors hover:text-cyan hover:underline"
        >
          Skip intro
        </button>
      </div>
    </div>
  );
}
