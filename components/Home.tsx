'use client';

/**
 * Home experience: cinematic 3D hero → cosmic ticker → featured
 * collections → the vault (featured products) → pinned "journey of a
 * grail" scroll story → premium features → community → finale CTA.
 */

import Link from 'next/link';
import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from './Providers';
import { Reveals, TextReveal, Magnetic } from './Motion';
import ProductCard from './ProductCard';
import Loader from './Loader';
import { FRANCHISES, PRODUCTS } from '@/lib/products';
import {
  ShieldIcon,
  BoxIcon,
  SparkIcon,
  TrophyIcon,
  LiveIcon,
  DiscordIcon,
  InstagramIcon,
  TikTokIcon,
  ArrowIcon,
  StarIcon,
} from './Icons';

gsap.registerPlugin(ScrollTrigger);

const HeroScene = dynamic(() => import('./three/HeroScene'), {
  ssr: false,
  loading: () => <div className="absolute inset-0" aria-hidden="true" />,
});

const TICKER = [
  'Graded Grails',
  'Live Breaks Weekly',
  'Sealed Vault Restocks',
  'PSA · BGS · CGC',
  'Mystery Boxes',
  'Fresh Pulls Daily',
  'Collector Rewards',
];

const JOURNEY = [
  {
    n: '01',
    title: 'The Pull',
    copy: 'Foil peels back. Time slows. Somewhere between the pack and your palm, a legend decides to show itself.',
  },
  {
    n: '02',
    title: 'The Grade',
    copy: 'Authenticated, encapsulated, immortalized. A gem-mint 10 is not a number — it is a monument.',
  },
  {
    n: '03',
    title: 'The Vault',
    copy: 'Every grail finds its keeper. Yours is waiting in the Star Town vault, under glass and starlight.',
  },
];

export default function Home() {
  const [reduced, setReduced] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const journeyRef = useRef<HTMLDivElement>(null);

  useEffect(() => setReduced(prefersReducedMotion()), []);

  /* Hero entrance + scroll-away depth */
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: 'expo.out' }, delay: 0.15 })
        .from('[data-hero-eyebrow]', { y: 30, opacity: 0, duration: 0.8 })
        .to(
          '[data-hero-line] .w > span',
          { y: 0, duration: 1.1, stagger: 0.06 },
          '-=0.4',
        )
        .from('[data-hero-sub]', { y: 26, opacity: 0, duration: 0.8 }, '-=0.6')
        .from(
          '[data-hero-cta] > *',
          { y: 24, opacity: 0, duration: 0.6, stagger: 0.1 },
          '-=0.5',
        );

      gsap.to('[data-hero-copy]', {
        y: -120,
        opacity: 0.25,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  /* Pinned journey story */
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const root = journeyRef.current!;
    const panels = root.querySelectorAll<HTMLElement>('[data-journey-panel]');
    const ctx = gsap.context(() => {
      panels.forEach((panel, i) => {
        gsap.fromTo(
          panel,
          { opacity: 0, y: 60, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: root,
              start: () => `top+=${i * innerHeight * 0.9} center`,
              end: () => `top+=${(i + 0.55) * innerHeight * 0.9} center`,
              scrub: true,
            },
          },
        );
        if (i < panels.length - 1) {
          gsap.to(panel, {
            opacity: 0,
            y: -60,
            ease: 'none',
            scrollTrigger: {
              trigger: root,
              start: () => `top+=${(i + 0.75) * innerHeight * 0.9} center`,
              end: () => `top+=${(i + 1) * innerHeight * 0.9} center`,
              scrub: true,
            },
          });
        }
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const featured = PRODUCTS.slice(0, 8);

  return (
    <>
      <Loader />

      {/* ================= HERO ================= */}
      <section
        ref={heroRef}
        className="relative flex min-h-[100svh] items-center overflow-hidden"
        aria-label="Star Town Cards — an immersive collector's universe"
      >
        <div className="absolute inset-0">
          <HeroScene reduced={reduced} />
        </div>
        {/* bottom fade into page */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-space to-transparent" />

        <div
          data-hero-copy
          className="pointer-events-none relative z-10 mx-auto w-[min(82rem,94vw)] pt-24 text-center"
        >
          <p
            data-hero-eyebrow
            className="eyebrow justify-center"
          >
            The Collector&rsquo;s Universe
          </p>
          <h1
            data-hero-line
            className="word-reveal display-xl mx-auto mt-6 max-w-5xl"
            aria-label="Where legends are collected."
          >
            {'Where Legends Are Collected.'.split(' ').map((w, i) => (
              <span key={i} aria-hidden="true">
                <span className="w">
                  <span>{w === 'Legends' ? <em className="text-cosmic not-italic">{w}</em> : w}</span>
                </span>{' '}
              </span>
            ))}
          </h1>
          <p
            data-hero-sub
            className="mx-auto mt-6 max-w-xl text-base text-mist md:text-lg"
          >
            The ultimate destination for collectors — graded grails, sealed
            vaults, and the chase you&rsquo;ll never forget.
          </p>
          <div
            data-hero-cta
            className="pointer-events-auto mt-10 flex flex-wrap items-center justify-center gap-4"
          >
            <Magnetic>
              <Link href="/collections" className="btn-primary">
                <span className="sheen" aria-hidden="true" />
                Shop Now
              </Link>
            </Magnetic>
            <Magnetic>
              <Link href="/collections?rarity=grail" className="btn-gold">
                <span className="sheen" aria-hidden="true" />
                Explore Vault
              </Link>
            </Magnetic>
            <Magnetic>
              <Link href="/#collections" className="btn-ghost">
                Watch Collection
              </Link>
            </Magnetic>
          </div>
        </div>

        <div className="absolute bottom-7 left-1/2 z-10 -translate-x-1/2 text-center">
          <p className="text-[0.6rem] uppercase tracking-[0.35em] text-mist-dim">
            Scroll to descend
          </p>
          <div className="mx-auto mt-2 h-9 w-px overflow-hidden bg-line">
            <div className="h-3 w-px animate-pulse bg-cyan" />
          </div>
        </div>
      </section>

      {/* ================= TICKER ================= */}
      <div
        className="relative z-10 overflow-hidden border-y border-line bg-void/60 py-4 backdrop-blur"
        aria-hidden="true"
      >
        <div className="marquee-track">
          {[...TICKER, ...TICKER].map((t, i) => (
            <span
              key={i}
              className="flex items-center gap-4 text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-mist-dim"
            >
              <StarIcon className="h-3 w-3 text-gold" filled />
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* ================= COLLECTIONS ================= */}
      <section id="collections" className="relative py-28 md:py-36">
        <Reveals>
          <div className="mx-auto w-[min(82rem,94vw)]">
            <div className="reveal max-w-2xl">
              <p className="eyebrow">Featured Collections</p>
              <TextReveal
                text="Six universes. One vault."
                className="display-lg mt-4"
              />
              <p className="mt-4 max-w-xl text-mist">
                Every franchise we carry is curated the way collectors deserve:
                authenticated, condition-obsessed, and priced with honor.
              </p>
            </div>

            <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {FRANCHISES.map((f, i) => (
                <Link
                  key={f.id}
                  href={`/collections?franchise=${f.id}`}
                  className="reveal group relative overflow-hidden rounded-3xl border border-line p-7 transition-all duration-500 ease-expo hover:-translate-y-2 hover:border-transparent"
                  style={{ transitionDelay: `${i * 30}ms` }}
                >
                  {/* base */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-b from-nebula/70 to-void/90"
                  />
                  {/* franchise aura — blooms on hover */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 opacity-25 transition-all duration-700 ease-expo group-hover:scale-125 group-hover:opacity-70"
                    style={{
                      background: `radial-gradient(120% 90% at 80% 0%, ${f.glow}55, transparent 60%), radial-gradient(100% 100% at 10% 110%, ${f.c2}66, transparent 55%)`,
                    }}
                  />
                  {/* orbiting spark */}
                  <span
                    aria-hidden="true"
                    className="spin-slow absolute -right-10 -top-10 h-32 w-32 rounded-full border border-dashed opacity-0 transition-opacity duration-500 group-hover:opacity-40"
                    style={{ borderColor: f.glow }}
                  />
                  <div className="relative">
                    <span
                      className="grid h-12 w-12 place-items-center rounded-2xl border text-star transition-transform duration-500 ease-expo group-hover:rotate-[15deg] group-hover:scale-110"
                      style={{
                        borderColor: `${f.glow}66`,
                        background: `linear-gradient(140deg, ${f.c2}AA, transparent)`,
                        color: f.glow,
                      }}
                    >
                      <StarIcon filled className="h-5 w-5" />
                    </span>
                    <h3 className="mt-6 font-display text-xl text-star">
                      {f.name}
                    </h3>
                    <p className="mt-2 min-h-[2.6rem] text-sm text-mist">
                      {f.tagline}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-mist-dim transition-colors duration-300 group-hover:text-cyan">
                      Enter collection
                      <ArrowIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </Reveals>
      </section>

      {/* ================= THE VAULT (featured products) ================= */}
      <section className="relative py-16 md:py-24" aria-label="Featured cards">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 mx-auto h-px w-2/3 bg-gradient-to-r from-transparent via-royal/60 to-transparent"
        />
        <Reveals>
          <div className="mx-auto w-[min(82rem,94vw)]">
            <div className="reveal flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="eyebrow">Trending Now</p>
                <TextReveal text="Fresh from the vault" className="display-lg mt-4" />
              </div>
              <Link href="/collections" className="btn-ghost !py-3.5">
                View All Cards <ArrowIcon />
              </Link>
            </div>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {featured.map((p, i) => (
                <div key={p.handle} className="reveal" style={{ transitionDelay: `${i * 20}ms` }}>
                  <ProductCard product={p} floatDelay={i * 0.7} />
                </div>
              ))}
            </div>
          </div>
        </Reveals>
      </section>

      {/* ================= JOURNEY (pinned scroll story) ================= */}
      <section aria-label="The journey of a grail">
        <div ref={journeyRef} className="relative h-[300vh]">
          <div className="sticky top-0 flex h-screen flex-col items-center justify-center overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(60% 50% at 50% 60%, rgba(59,29,143,0.35), transparent 70%)',
              }}
            />
            <p className="eyebrow relative">The Journey of a Grail</p>
            <div className="relative mt-6 grid h-72 w-[min(46rem,90vw)] place-items-center text-center">
              {JOURNEY.map((j) => (
                <div
                  key={j.n}
                  data-journey-panel
                  className="col-start-1 row-start-1"
                >
                  <p className="font-display text-sm tracking-[0.4em] text-gold">
                    {j.n}
                  </p>
                  <h2 className="display-lg mt-3">{j.title}</h2>
                  <p className="mx-auto mt-5 max-w-lg text-mist">{j.copy}</p>
                </div>
              ))}
            </div>
            <p className="relative mt-8 text-[0.6rem] uppercase tracking-[0.35em] text-mist-dim">
              Keep scrolling
            </p>
          </div>
        </div>
      </section>

      {/* ================= PREMIUM FEATURES ================= */}
      <section id="premium" className="relative py-28 md:py-36">
        <Reveals>
          <div className="mx-auto w-[min(82rem,94vw)]">
            <div className="reveal mx-auto max-w-2xl text-center">
              <p className="eyebrow justify-center">Collector Grade</p>
              <TextReveal
                text="Built for the obsessed"
                className="display-lg mt-4"
              />
            </div>
            <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  Icon: ShieldIcon,
                  title: 'Authenticity, Guaranteed',
                  copy: 'Every slab verified, every sealed product sourced direct. No exceptions, ever.',
                },
                {
                  Icon: BoxIcon,
                  title: 'Mystery Boxes',
                  copy: 'Every box holds a slab. One in ten holds a grail. All of them hold adrenaline.',
                },
                {
                  Icon: SparkIcon,
                  title: 'Collector Rewards',
                  copy: 'Points on every pull. Early vault access, exclusive breaks, birthday packs.',
                },
                {
                  Icon: TrophyIcon,
                  title: 'Live Inventory',
                  copy: 'What you see is in the case. Hot cards and fresh pulls update in real time.',
                },
              ].map(({ Icon, title, copy }, i) => (
                <div
                  key={title}
                  className="reveal glass group rounded-3xl p-7 transition-all duration-500 ease-expo hover:-translate-y-2 hover:border-cyan/40"
                  style={{ transitionDelay: `${i * 30}ms` }}
                >
                  <span className="grid h-12 w-12 place-items-center rounded-2xl border border-royal/50 bg-royal/20 text-cyan transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                    <Icon />
                  </span>
                  <h3 className="mt-6 font-body text-base font-bold text-star">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm text-mist-dim">{copy}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveals>
      </section>

      {/* ================= COMMUNITY ================= */}
      <section id="community" className="relative py-24 md:py-32">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 mx-auto h-px w-2/3 bg-gradient-to-r from-transparent via-cyan/40 to-transparent"
        />
        <Reveals>
          <div className="mx-auto w-[min(82rem,94vw)]">
            <div className="reveal flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="eyebrow">The Constellation</p>
                <TextReveal
                  text="Join the collector community"
                  className="display-lg mt-4"
                />
              </div>
            </div>
            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {[
                {
                  Icon: LiveIcon,
                  title: 'Live Breaks',
                  copy: 'Rip with us every Friday night. Real pulls, real reactions, zero scripts.',
                  cta: 'Reserve a spot',
                  glow: '#F5C518',
                },
                {
                  Icon: DiscordIcon,
                  title: 'Discord Lounge',
                  copy: 'Trade talk, pull sharing, price checks, and grail hunting around the clock.',
                  cta: 'Join the server',
                  glow: '#6D28D9',
                },
                {
                  Icon: InstagramIcon,
                  title: 'Collector Gallery',
                  copy: 'Your showcases, featured. Tag your pulls and enter the monthly spotlight.',
                  cta: 'See the gallery',
                  glow: '#22D3EE',
                },
              ].map(({ Icon, title, copy, cta, glow }, i) => (
                <a
                  key={title}
                  href="#"
                  className="reveal group relative overflow-hidden rounded-3xl border border-line p-8 transition-all duration-500 ease-expo hover:-translate-y-2"
                  style={{ transitionDelay: `${i * 40}ms` }}
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-b from-nebula/60 to-void/90"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-20 blur-2xl transition-opacity duration-500 group-hover:opacity-50"
                    style={{ background: glow }}
                  />
                  <div className="relative">
                    <span
                      className="grid h-12 w-12 place-items-center rounded-2xl border border-line text-star"
                      style={{ color: glow }}
                    >
                      <Icon />
                    </span>
                    <h3 className="mt-6 font-display text-lg text-star">{title}</h3>
                    <p className="mt-2 text-sm text-mist-dim">{copy}</p>
                    <span className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-mist transition-colors group-hover:text-cyan">
                      {cta}
                      <ArrowIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1.5" />
                    </span>
                  </div>
                </a>
              ))}
            </div>
            <p className="reveal mt-8 flex items-center justify-center gap-6 text-mist-dim">
              <TikTokIcon className="h-5 w-5" />
              <span className="text-xs uppercase tracking-[0.3em]">
                @startowncards — pulls posted daily
              </span>
            </p>
          </div>
        </Reveals>
      </section>

      {/* ================= FINALE ================= */}
      <section className="relative overflow-hidden py-32 text-center md:py-44">
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(55% 60% at 50% 100%, rgba(59,29,143,0.5), transparent 70%), radial-gradient(40% 40% at 50% 0%, rgba(34,211,238,0.12), transparent 70%)',
          }}
        />
        <span
          aria-hidden="true"
          className="pulse-glow absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-display text-[22rem] leading-none text-transparent"
          style={{ WebkitTextStroke: '1px rgba(244,242,255,0.06)' }}
        >
          ★
        </span>
        <Reveals>
          <div className="relative mx-auto w-[min(82rem,94vw)]">
            <p className="reveal eyebrow justify-center">Your Move, Collector</p>
            <TextReveal
              text="The chase begins tonight."
              className="display-xl mx-auto mt-6 max-w-4xl"
            />
            <p className="reveal mx-auto mt-6 max-w-xl text-mist">
              Somewhere in the vault is the card you&rsquo;ve been hunting your
              whole life. Come find it.
            </p>
            <div className="reveal mt-10 flex flex-wrap items-center justify-center gap-4">
              <Magnetic>
                <Link href="/collections" className="btn-primary">
                  <span className="sheen" aria-hidden="true" />
                  Enter the Vault
                </Link>
              </Magnetic>
              <Magnetic>
                <Link href="/about" className="btn-ghost">
                  Our Story
                </Link>
              </Magnetic>
            </div>
          </div>
        </Reveals>
      </section>
    </>
  );
}
