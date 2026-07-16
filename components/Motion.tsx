'use client';

/**
 * Shared motion primitives: scroll reveals, word-by-word text reveal,
 * and magnetic buttons — all GSAP, all reduced-motion aware.
 */

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from './Providers';

gsap.registerPlugin(ScrollTrigger);

/** Fade-up any children marked .reveal inside this wrapper. */
export function Reveals({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current!;
    const items = root.querySelectorAll<HTMLElement>('.reveal');
    if (prefersReducedMotion()) {
      items.forEach((el) => {
        el.style.opacity = '1';
        el.style.transform = 'none';
      });
      return;
    }
    const tweens: gsap.core.Tween[] = [];
    items.forEach((el) => {
      tweens.push(
        gsap.to(el, {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'expo.out',
          scrollTrigger: { trigger: el, start: 'top 88%' },
        }),
      );
    });
    return () => tweens.forEach((t) => {
      t.scrollTrigger?.kill();
      t.kill();
    });
  }, []);

  return <div ref={ref}>{children}</div>;
}

/** Splits text into words and slides them up on scroll. */
export function TextReveal({
  text,
  as: Tag = 'h2',
  className,
}: {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p';
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current!;
    if (prefersReducedMotion()) return;
    const spans = el.querySelectorAll<HTMLElement>('.w > span');
    const tween = gsap.to(spans, {
      y: 0,
      duration: 0.9,
      stagger: 0.045,
      ease: 'expo.out',
      scrollTrigger: { trigger: el, start: 'top 86%' },
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    // @ts-expect-error dynamic tag ref
    <Tag ref={ref} className={`word-reveal ${className ?? ''}`} aria-label={text}>
      {text.split(' ').map((word, i) => (
        <span key={i} aria-hidden="true">
          <span className="w">
            <span>{word}</span>
          </span>{' '}
        </span>
      ))}
    </Tag>
  );
}

/** Wraps children with a magnetic pull-toward-cursor effect. */
export function Magnetic({ children }: { children: React.ReactElement }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    if (window.matchMedia('(hover: none)').matches) return;
    const el = ref.current!;
    const target = el.firstElementChild as HTMLElement | null;
    if (!target) return;

    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width - 0.5) * 14;
      const y = ((e.clientY - r.top) / r.height - 0.5) * 10;
      gsap.to(target, { x, y, duration: 0.4, ease: 'power3.out' });
    };
    const onLeave = () =>
      gsap.to(target, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1,0.5)' });

    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);
    return () => {
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <div ref={ref} className="inline-block">
      {children}
    </div>
  );
}
