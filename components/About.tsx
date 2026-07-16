'use client';

/**
 * Our Story — cinematic scroll: opening statement, drawn timeline,
 * trust pillars, closing CTA.
 */

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from './Providers';
import { Reveals, TextReveal, Magnetic } from './Motion';
import { ShieldIcon, SparkIcon, TrophyIcon } from './Icons';

gsap.registerPlugin(ScrollTrigger);

const TIMELINE = [
  {
    year: 'The Spark',
    copy: 'It started with a single binder and a stubborn belief: collectors deserve a shop that treats every card like a grail.',
  },
  {
    year: 'The Shop',
    copy: 'Star Town Cards opened its doors — a home for rip nights, trade tables, and the kind of pulls people talk about for years.',
  },
  {
    year: 'The Vault',
    copy: 'Graded inventory grew into a true vault: slabs verified, sealed cases sourced direct, provenance documented on everything.',
  },
  {
    year: 'The Universe',
    copy: 'Today the community spans live breaks, a thriving Discord, and collectors across the country. The chase never stops.',
  },
];

export default function About() {
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !lineRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-line-fill]',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          transformOrigin: 'top',
          scrollTrigger: {
            trigger: lineRef.current,
            start: 'top 70%',
            end: 'bottom 55%',
            scrub: true,
          },
        },
      );
    }, lineRef);
    return () => ctx.revert();
  }, []);

  return (
    <div className="pb-28 pt-36">
      {/* Opening statement */}
      <Reveals>
        <header className="mx-auto w-[min(60rem,94vw)] text-center">
          <p className="reveal eyebrow justify-center">Our Story</p>
          <TextReveal
            text="Every collection begins with one card you couldn't forget."
            className="display-xl mt-6"
          />
          <p className="reveal mx-auto mt-8 max-w-2xl text-lg text-mist">
            Star Town Cards exists for that feeling — the pull that made your
            hands shake, the trade that made your week, the slab you check on
            before you turn off the lights. We&rsquo;re collectors first,
            retailers second, and we built the shop we always wished existed.
          </p>
        </header>
      </Reveals>

      {/* Timeline */}
      <section
        ref={lineRef}
        className="relative mx-auto mt-28 w-[min(52rem,94vw)]"
        aria-label="Our history"
      >
        <div
          aria-hidden="true"
          className="absolute left-4 top-0 h-full w-px bg-line md:left-1/2"
        >
          <div
            data-line-fill
            className="h-full w-px bg-gradient-to-b from-cyan via-royal to-gold"
          />
        </div>
        <Reveals>
          <ol className="grid gap-16">
            {TIMELINE.map((t, i) => (
              <li
                key={t.year}
                className={`reveal relative pl-12 md:w-1/2 md:pl-0 ${
                  i % 2 === 0
                    ? 'md:pr-14 md:text-right'
                    : 'md:ml-auto md:pl-14'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute top-1.5 grid h-8 w-8 -translate-x-1/2 place-items-center rounded-full border border-royal bg-space left-4 md:left-auto ${
                    i % 2 === 0 ? 'md:-right-4 md:translate-x-0' : 'md:-left-4 md:translate-x-0'
                  }`}
                >
                  <span className="h-2 w-2 rounded-full bg-cyan shadow-[0_0_12px_rgba(34,211,238,0.9)]" />
                </span>
                <h2 className="font-display text-xl text-star">{t.year}</h2>
                <p className="mt-3 text-mist">{t.copy}</p>
              </li>
            ))}
          </ol>
        </Reveals>
      </section>

      {/* Trust pillars */}
      <Reveals>
        <section
          className="mx-auto mt-32 w-[min(82rem,94vw)]"
          aria-label="Why collectors trust us"
        >
          <div className="reveal mx-auto max-w-2xl text-center">
            <p className="eyebrow justify-center">The Star Town Standard</p>
            <TextReveal
              text="Why collectors trust the vault"
              className="display-lg mt-4"
            />
          </div>
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {[
              {
                Icon: ShieldIcon,
                title: 'Authenticity is non-negotiable',
                copy: 'Every graded card verified against its cert. Every sealed product sourced from distribution — never resealed, never gambled.',
              },
              {
                Icon: TrophyIcon,
                title: 'Condition obsession',
                copy: 'We grade our own raw singles conservatively and photograph reality, not fantasy. What arrives is what you saw.',
              },
              {
                Icon: SparkIcon,
                title: 'Community over margin',
                copy: 'Fair buylist offers, honest advice, and a trade table where beginners are treated like regulars.',
              },
            ].map(({ Icon, title, copy }, i) => (
              <div
                key={title}
                className="reveal glass rounded-3xl p-8"
                style={{ transitionDelay: `${i * 40}ms` }}
              >
                <span className="grid h-12 w-12 place-items-center rounded-2xl border border-royal/50 bg-royal/20 text-cyan">
                  <Icon />
                </span>
                <h3 className="mt-6 font-body text-base font-bold text-star">
                  {title}
                </h3>
                <p className="mt-2.5 text-sm text-mist-dim">{copy}</p>
              </div>
            ))}
          </div>
        </section>
      </Reveals>

      {/* Closing */}
      <Reveals>
        <section className="mx-auto mt-32 w-[min(60rem,94vw)] text-center">
          <TextReveal
            text="Come write your chapter."
            className="display-lg"
          />
          <div className="reveal mt-8 flex justify-center">
            <Magnetic>
              <Link href="/collections" className="btn-primary">
                <span className="sheen" aria-hidden="true" />
                Enter the Vault
              </Link>
            </Magnetic>
          </div>
        </section>
      </Reveals>
    </div>
  );
}
