'use client';

/**
 * Product experience: interactive 3D card viewer, collector intel,
 * rarity aura, related cards, and recently-viewed memory.
 */

import Link from 'next/link';
import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import { useStore } from './Providers';
import ProductCard from './ProductCard';
import {
  RARITY_COLOR,
  RARITY_LABEL,
  byHandle,
  money,
  related,
  type Product,
} from '@/lib/products';
import { HeartIcon, ShieldIcon, ArrowIcon, SparkIcon } from './Icons';

const CardViewer = dynamic(() => import('./three/CardViewer'), {
  ssr: false,
  loading: () => (
    <div className="grid h-full w-full place-items-center text-xs uppercase tracking-[0.3em] text-mist-dim">
      Summoning card…
    </div>
  ),
});

export default function ProductDetail({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, wishlist } = useStore();
  const saved = wishlist.includes(product.handle);
  const rarity = RARITY_COLOR[product.rarity];
  const [recent, setRecent] = useState<Product[]>([]);

  /* Recently viewed memory */
  useEffect(() => {
    try {
      const key = 'stc-recent';
      const prev: string[] = JSON.parse(localStorage.getItem(key) ?? '[]');
      setRecent(
        prev
          .filter((h) => h !== product.handle)
          .map((h) => byHandle(h))
          .filter((p): p is Product => !!p)
          .slice(0, 4),
      );
      localStorage.setItem(
        key,
        JSON.stringify(
          [product.handle, ...prev.filter((h) => h !== product.handle)].slice(0, 8),
        ),
      );
    } catch {}
  }, [product.handle]);

  return (
    <div className="mx-auto w-[min(82rem,94vw)] pb-28 pt-32">
      <nav aria-label="Breadcrumb" className="text-xs text-mist-dim">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" className="transition-colors hover:text-cyan">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/collections" className="transition-colors hover:text-cyan">
              The Vault
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-mist">
            {product.name}
          </li>
        </ol>
      </nav>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1.1fr_1fr]">
        {/* ---------- 3D viewer stage ---------- */}
        <div className="relative overflow-hidden rounded-[2rem] border border-line">
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background: `radial-gradient(70% 55% at 50% 45%, ${product.art.glow}22, transparent 70%), linear-gradient(175deg, rgba(20,27,60,0.7), rgba(5,5,5,0.95))`,
            }}
          />
          <div className="relative aspect-[4/4.6] w-full md:aspect-[4/4.2]">
            <CardViewer product={product} />
          </div>
          <p className="relative border-t border-line px-6 py-3.5 text-center text-[0.62rem] uppercase tracking-[0.3em] text-mist-dim">
            Drag to rotate · Scroll to zoom · Light follows your cursor
          </p>
        </div>

        {/* ---------- Intel panel ---------- */}
        <div className="flex flex-col justify-center">
          <div className="flex flex-wrap items-center gap-3">
            <span
              className="rounded-full px-3.5 py-1.5 text-[0.62rem] font-bold uppercase tracking-[0.18em] text-space"
              style={{ background: rarity }}
            >
              {RARITY_LABEL[product.rarity]}
            </span>
            {product.grade && (
              <span className="rounded-full border border-gold/50 bg-gold/10 px-3.5 py-1.5 text-[0.62rem] font-bold uppercase tracking-[0.18em] text-gold">
                {product.grade}
              </span>
            )}
            <span className="text-[0.62rem] uppercase tracking-[0.25em] text-mist-dim">
              {product.set} · {product.year}
            </span>
          </div>

          <h1 className="display-lg mt-5">{product.name}</h1>
          <p className="mt-4 max-w-lg text-mist">{product.tagline}</p>

          <p className="mt-7 font-display text-3xl text-gold tabular-nums">
            {money(product.price)}
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <button
              onClick={() => addToCart(product.handle)}
              className="btn-primary"
            >
              <span className="sheen" aria-hidden="true" />
              Add to Cart
            </button>
            <button
              onClick={() => toggleWishlist(product.handle)}
              aria-pressed={saved}
              className={`btn-ghost ${saved ? '!border-royal !text-star' : ''}`}
            >
              <HeartIcon filled={saved} className="h-4 w-4" />
              {saved ? 'Saved' : 'Wishlist'}
            </button>
          </div>

          {/* Collector intel */}
          <dl className="mt-10 grid grid-cols-2 gap-4">
            {[
              ['Franchise', product.franchise.replace('-', ' ')],
              ['Type', product.kind],
              ['Set', product.set],
              product.pop
                ? ['Population', `${product.pop.toLocaleString()} graded`]
                : ['Year', String(product.year)],
            ].map(([dt, dd]) => (
              <div key={dt} className="glass rounded-2xl px-5 py-4">
                <dt className="text-[0.6rem] uppercase tracking-[0.25em] text-mist-dim">
                  {dt}
                </dt>
                <dd className="mt-1 text-sm font-semibold capitalize text-star">
                  {dd}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-line bg-void/50 px-5 py-4">
            <ShieldIcon className="mt-0.5 h-5 w-5 flex-none text-cyan" />
            <p className="text-xs leading-relaxed text-mist-dim">
              <span className="font-semibold text-mist">
                Star Town Authenticity Promise.
              </span>{' '}
              Verified provenance, tamper-sealed shipping, and full-value
              insurance on every order. If it isn&rsquo;t genuine, it never
              enters the vault.
            </p>
          </div>
        </div>
      </div>

      {/* ---------- Related ---------- */}
      <section className="mt-24" aria-label="Related cards">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Continue the Hunt</p>
            <h2 className="display-lg mt-3 !text-3xl">Collectors also chased</h2>
          </div>
          <Link href="/collections" className="btn-ghost !py-3 !text-xs">
            View All <ArrowIcon className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {related(product).map((p, i) => (
            <ProductCard key={p.handle} product={p} floatDelay={i * 0.5} />
          ))}
        </div>
      </section>

      {/* ---------- Recently viewed ---------- */}
      {recent.length > 0 && (
        <section className="mt-20" aria-label="Recently viewed">
          <div className="flex items-center gap-3">
            <SparkIcon className="h-5 w-5 text-royal" />
            <h2 className="font-display text-lg uppercase tracking-wide text-star">
              Your recent orbit
            </h2>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {recent.map((p, i) => (
              <ProductCard key={p.handle} product={p} floatDelay={i * 0.5} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
