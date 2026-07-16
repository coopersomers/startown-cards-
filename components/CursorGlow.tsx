'use client';

import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from './Providers';

/** Ambient light that follows the cursor + a trailing ring that swells
 *  over interactive elements. Desktop pointers only. */
export default function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    if (window.matchMedia('(hover: none)').matches) return;
    const glow = glowRef.current!;
    const ring = ringRef.current!;

    let px = innerWidth / 2;
    let py = innerHeight / 2;
    let rx = px;
    let ry = py;
    let raf = 0;
    let visible = false;

    const onMove = (e: MouseEvent) => {
      px = e.clientX;
      py = e.clientY;
      if (!visible) {
        visible = true;
        glow.style.opacity = '1';
        ring.style.opacity = '1';
      }
      const el = (e.target as HTMLElement).closest('a,button,[data-tilt]');
      ring.classList.toggle('cursor-hot', !!el);
    };

    const tick = () => {
      rx += (px - rx) * 0.14;
      ry += (py - ry) * 0.14;
      glow.style.transform = `translate(${px - 260}px, ${py - 260}px)`;
      ring.style.transform = `translate(${rx - 17}px, ${ry - 17}px)`;
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[3] h-[520px] w-[520px] opacity-0 transition-opacity duration-700"
        style={{
          background:
            'radial-gradient(circle, rgba(109,40,217,0.10), rgba(34,211,238,0.05) 40%, transparent 70%)',
        }}
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[130] h-[34px] w-[34px] rounded-full border border-cyan/50 opacity-0 shadow-[0_0_18px_rgba(34,211,238,0.25)] transition-[width,height,border-color,opacity] duration-300 ease-expo [&.cursor-hot]:h-[52px] [&.cursor-hot]:w-[52px] [&.cursor-hot]:border-gold/70"
      />
    </>
  );
}
