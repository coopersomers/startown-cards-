'use client';

/**
 * The product card: 3D tilt physics, pointer glare, rarity aura,
 * idle float, wishlist + add-to-cart. Grails earn an animated
 * conic ring.
 */

import Link from 'next/link';
import { useRef } from 'react';
import { useStore, prefersReducedMotion } from './Providers';
import {
  RARITY_COLOR,
  RARITY_LABEL,
  money,
  type Product,
} from '@/lib/products';
import { HeartIcon, CartIcon, ArrowIcon } from './Icons';

export default function ProductCard({
  product,
  floatDelay = 0,
}: {
  product: Product;
  floatDelay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { addToCart, toggleWishlist, wishlist } = useStore();
  const saved = wishlist.includes(product.handle);
  const rarity = RARITY_COLOR[product.rarity];

  const onMove = (e: React.PointerEvent) => {
    if (prefersReducedMotion()) return;
    const el = ref.current!;
    const r = el.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width;
    const ny = (e.clientY - r.top) / r.height;
    el.style.transform = `perspective(900px) rotateY(${(nx - 0.5) * 12}deg) rotateX(${(0.5 - ny) * 10}deg) translateY(-6px)`;
    el.style.setProperty('--gx', `${nx * 100}%`);
    el.style.setProperty('--gy', `${ny * 100}%`);
  };

  const onLeave = () => {
    const el = ref.current!;
    el.style.transition = 'transform .7s cubic-bezier(.16,1,.3,1)';
    el.style.transform = '';
    setTimeout(() => (el.style.transition = ''), 700);
  };

  return (
    <div
      className="floaty"
      style={{ animationDelay: `${floatDelay}s` }}
      data-tilt
    >
      <div
        ref={ref}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        className={`pcard group relative rounded-3xl border border-line bg-gradient-to-b from-nebula/60 to-void/80 p-4 transition-shadow duration-500 hover:shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)] ${
          product.rarity === 'grail' ? 'grail-ring' : ''
        }`}
        style={{
          boxShadow: `0 24px 60px -32px ${rarity}55`,
        }}
      >
        {/* Art panel */}
        <Link
          href={`/product/${product.handle}`}
          className="relative block aspect-[5/6] cursor-pointer overflow-hidden rounded-2xl border border-line"
          aria-label={`View ${product.name}`}
        >
          <span
            aria-hidden="true"
            className="absolute inset-0 transition-transform duration-700 ease-expo group-hover:scale-110"
            style={{
              background: `radial-gradient(90% 70% at 50% 35%, ${product.art.glow}66, transparent 65%), linear-gradient(160deg, ${product.art.c1}, ${product.art.c2} 75%)`,
            }}
          />
          {/* holo diagonal lines */}
          <span
            aria-hidden="true"
            className="absolute inset-0 opacity-40"
            style={{
              background:
                'repeating-linear-gradient(50deg, rgba(244,242,255,0.07) 0 2px, transparent 2px 11px)',
            }}
          />
          {/* pointer glare */}
          <span aria-hidden="true" className="pcard-glare absolute inset-0" />
          {/* inner card silhouette */}
          <span
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 h-[68%] w-[52%] -translate-x-1/2 -translate-y-1/2 rounded-xl border border-star/25 bg-space/25 backdrop-blur-[2px] transition-transform duration-700 ease-expo group-hover:rotate-2 group-hover:scale-105"
          />
          <span
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-display text-4xl"
            style={{ color: `${product.art.glow}` }}
          >
            ★
          </span>
          {/* rarity chip */}
          <span
            className="absolute left-3 top-3 rounded-full px-3 py-1 text-[0.6rem] font-bold uppercase tracking-[0.16em] text-space"
            style={{ background: rarity }}
          >
            {RARITY_LABEL[product.rarity]}
          </span>
          {product.grade && (
            <span className="absolute right-3 top-3 rounded-full border border-star/30 bg-space/60 px-3 py-1 text-[0.6rem] font-bold uppercase tracking-[0.14em] text-star backdrop-blur">
              {product.grade}
            </span>
          )}
        </Link>

        {/* Meta */}
        <div className="mt-4 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <Link
              href={`/product/${product.handle}`}
              className="block truncate font-body text-sm font-semibold text-star transition-colors hover:text-cyan"
            >
              {product.name}
            </Link>
            <p className="mt-0.5 text-xs text-mist-dim">
              {product.set} · {product.year}
            </p>
          </div>
          <p className="font-display text-base text-gold tabular-nums">
            {money(product.price)}
          </p>
        </div>

        {/* Actions */}
        <div className="mt-4 flex items-center gap-2">
          <button
            onClick={() => addToCart(product.handle)}
            className="btn-ghost flex-1 !rounded-xl !px-4 !py-3 !text-[0.68rem]"
            aria-label={`Add ${product.name} to cart`}
          >
            <CartIcon className="h-4 w-4" /> Add to Cart
          </button>
          <button
            onClick={() => toggleWishlist(product.handle)}
            aria-label={
              saved
                ? `Remove ${product.name} from wishlist`
                : `Save ${product.name} to wishlist`
            }
            aria-pressed={saved}
            className={`grid h-11 w-11 cursor-pointer place-items-center rounded-xl border transition-all duration-300 ${
              saved
                ? 'border-royal bg-royal/25 text-star'
                : 'border-line text-mist hover:border-royal/60 hover:text-star'
            }`}
          >
            <HeartIcon filled={saved} className="h-4.5 w-4.5 h-[18px] w-[18px]" />
          </button>
          <Link
            href={`/product/${product.handle}`}
            aria-label={`Open ${product.name}`}
            className="grid h-11 w-11 cursor-pointer place-items-center rounded-xl border border-line text-mist transition-all duration-300 hover:border-cyan/60 hover:text-cyan"
          >
            <ArrowIcon />
          </Link>
        </div>
      </div>
    </div>
  );
}
