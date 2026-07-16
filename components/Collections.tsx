'use client';

/**
 * The Vault — luxury collection browser. Instant search, franchise /
 * rarity / kind filtering, animated sorting, sticky filter bar.
 */

import { useMemo, useRef, useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import gsap from 'gsap';
import ProductCard from './ProductCard';
import { prefersReducedMotion } from './Providers';
import {
  FRANCHISES,
  PRODUCTS,
  RARITY_LABEL,
  type Franchise,
  type Rarity,
} from '@/lib/products';
import { SearchIcon } from './Icons';

type Sort = 'featured' | 'price-desc' | 'price-asc' | 'newest';

const KINDS = [
  ['graded', 'Graded'],
  ['sealed', 'Sealed'],
  ['single', 'Singles'],
  ['mystery', 'Mystery'],
] as const;

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={`cursor-pointer whitespace-nowrap rounded-full border px-4 py-2 text-[0.68rem] font-bold uppercase tracking-[0.14em] transition-all duration-300 ease-expo ${
        active
          ? 'border-cyan/70 bg-cyan/15 text-cyan shadow-[0_0_20px_rgba(34,211,238,0.25)]'
          : 'border-line text-mist-dim hover:border-mist-dim hover:text-mist'
      }`}
    >
      {children}
    </button>
  );
}

function CollectionsInner() {
  const params = useSearchParams();
  const [query, setQuery] = useState('');
  const [franchise, setFranchise] = useState<Franchise | 'all'>(
    (params.get('franchise') as Franchise) || 'all',
  );
  const [rarity, setRarity] = useState<Rarity | 'all'>(
    (params.get('rarity') as Rarity) || 'all',
  );
  const [kind, setKind] = useState<string>(params.get('kind') || 'all');
  const [sort, setSort] = useState<Sort>('featured');
  const gridRef = useRef<HTMLDivElement>(null);

  const results = useMemo(() => {
    let list = PRODUCTS.filter((p) => {
      if (franchise !== 'all' && p.franchise !== franchise) return false;
      if (rarity !== 'all' && p.rarity !== rarity) return false;
      if (kind !== 'all' && p.kind !== kind) return false;
      if (query) {
        const q = query.toLowerCase();
        return (
          p.name.toLowerCase().includes(q) ||
          p.set.toLowerCase().includes(q) ||
          p.franchise.includes(q)
        );
      }
      return true;
    });
    switch (sort) {
      case 'price-desc':
        list = [...list].sort((a, b) => b.price - a.price);
        break;
      case 'price-asc':
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case 'newest':
        list = [...list].sort((a, b) => b.year - a.year);
        break;
    }
    return list;
  }, [query, franchise, rarity, kind, sort]);

  /* Animate grid on any filter change */
  useEffect(() => {
    if (prefersReducedMotion() || !gridRef.current) return;
    const cards = gridRef.current.children;
    gsap.fromTo(
      cards,
      { opacity: 0, y: 34, scale: 0.97 },
      { opacity: 1, y: 0, scale: 1, duration: 0.7, stagger: 0.05, ease: 'expo.out' },
    );
  }, [results]);

  return (
    <div className="mx-auto w-[min(82rem,94vw)] pb-28 pt-32">
      <header className="max-w-2xl">
        <p className="eyebrow">The Vault</p>
        <h1 className="display-lg mt-4">Every card, under starlight</h1>
        <p className="mt-4 text-mist">
          Instant search across graded slabs, sealed product, chase singles,
          and vault-exclusive mystery boxes.
        </p>
      </header>

      {/* Sticky filter bar */}
      <div className="glass sticky top-[70px] z-40 mt-10 rounded-3xl p-4">
        <div className="flex flex-wrap items-center gap-3">
          <label className="relative flex-1 basis-56">
            <span className="sr-only">Search the vault</span>
            <SearchIcon className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-mist-dim" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search cards, sets, franchises…"
              className="w-full rounded-full border border-line bg-space/60 py-3 pl-11 pr-4 text-sm text-star placeholder:text-mist-dim focus:border-cyan/60 focus:outline-none"
            />
          </label>
          <label className="flex items-center gap-2 text-xs text-mist-dim">
            <span className="uppercase tracking-[0.18em]">Sort</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="cursor-pointer rounded-full border border-line bg-space/60 px-4 py-3 text-xs font-semibold uppercase tracking-wider text-star focus:border-cyan/60 focus:outline-none"
            >
              <option value="featured">Featured</option>
              <option value="price-desc">Price · High to Low</option>
              <option value="price-asc">Price · Low to High</option>
              <option value="newest">Newest</option>
            </select>
          </label>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          <Chip active={franchise === 'all'} onClick={() => setFranchise('all')}>
            All Franchises
          </Chip>
          {FRANCHISES.map((f) => (
            <Chip
              key={f.id}
              active={franchise === f.id}
              onClick={() => setFranchise(f.id)}
            >
              {f.name}
            </Chip>
          ))}
        </div>

        <div className="mt-2 flex flex-wrap gap-2">
          <Chip active={rarity === 'all'} onClick={() => setRarity('all')}>
            All Rarities
          </Chip>
          {(Object.keys(RARITY_LABEL) as Rarity[]).map((r) => (
            <Chip key={r} active={rarity === r} onClick={() => setRarity(r)}>
              {RARITY_LABEL[r]}
            </Chip>
          ))}
          <span className="mx-1 hidden w-px bg-line sm:block" aria-hidden="true" />
          <Chip active={kind === 'all'} onClick={() => setKind('all')}>
            All Types
          </Chip>
          {KINDS.map(([k, label]) => (
            <Chip key={k} active={kind === k} onClick={() => setKind(k)}>
              {label}
            </Chip>
          ))}
        </div>
      </div>

      {/* Results */}
      <p className="mt-8 text-xs uppercase tracking-[0.25em] text-mist-dim" aria-live="polite">
        {results.length} {results.length === 1 ? 'treasure' : 'treasures'} found
      </p>
      {results.length === 0 ? (
        <div className="glass mt-6 rounded-3xl p-14 text-center">
          <p className="font-display text-lg text-star">
            The stars are quiet here.
          </p>
          <p className="mt-2 text-sm text-mist-dim">
            No cards match that search — try widening the filters.
          </p>
          <button
            onClick={() => {
              setQuery('');
              setFranchise('all');
              setRarity('all');
              setKind('all');
            }}
            className="btn-ghost mt-6 !py-3 !text-xs"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div
          ref={gridRef}
          className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {results.map((p, i) => (
            <ProductCard key={p.handle} product={p} floatDelay={i * 0.6} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function Collections() {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <CollectionsInner />
    </Suspense>
  );
}
