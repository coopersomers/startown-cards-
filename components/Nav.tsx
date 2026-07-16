'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useStore } from './Providers';
import CartDrawer from './CartDrawer';
import { StarIcon, CartIcon, HeartIcon, MenuIcon, CloseIcon } from './Icons';

const LINKS = [
  { href: '/collections', label: 'The Vault' },
  { href: '/#collections', label: 'Collections' },
  { href: '/about', label: 'Our Story' },
  { href: '/#community', label: 'Community' },
];

export default function Nav() {
  const { cartCount, wishlist, setCartOpen } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-cyan focus:px-5 focus:py-2 focus:text-space"
      >
        Skip to content
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-[100] transition-all duration-500 ease-expo ${
          scrolled ? 'glass py-3' : 'py-5'
        }`}
      >
        <div className="mx-auto flex w-[min(82rem,94vw)] items-center justify-between gap-4">
          <Link
            href="/"
            className="group flex items-center gap-2.5"
            aria-label="Star Town Cards — home"
          >
            <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-royal to-midnight text-gold shadow-[0_0_24px_rgba(109,40,217,0.5)] transition-transform duration-300 group-hover:rotate-12">
              <StarIcon className="h-4.5 w-4.5 h-[18px] w-[18px]" filled />
            </span>
            <span className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-star">
              Star Town
              <span className="block text-[0.6rem] font-normal tracking-[0.42em] text-cyan">
                Cards
              </span>
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-9 lg:flex">
            {LINKS.map((l) => (
              <Link
                key={l.label}
                href={l.href}
                className="text-xs font-semibold uppercase tracking-[0.18em] text-mist transition-colors duration-300 hover:text-cyan"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <Link
              href="/collections"
              aria-label={`Wishlist — ${wishlist.length} saved`}
              className="relative grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-line text-mist transition-all duration-300 hover:border-cyan/60 hover:text-cyan"
            >
              <HeartIcon />
              {wishlist.length > 0 && (
                <span className="absolute -right-0.5 -top-0.5 grid h-4.5 min-w-[18px] place-items-center rounded-full bg-royal px-1 text-[0.6rem] font-bold text-star">
                  {wishlist.length}
                </span>
              )}
            </Link>
            <button
              onClick={() => setCartOpen(true)}
              aria-label={`Open cart — ${cartCount} items`}
              className="relative grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-line text-mist transition-all duration-300 hover:border-gold/70 hover:text-gold"
            >
              <CartIcon />
              {cartCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 grid min-w-[18px] place-items-center rounded-full bg-gold px-1 text-[0.6rem] font-bold text-space">
                  {cartCount}
                </span>
              )}
            </button>
            <Link href="/collections" className="btn-primary !hidden !px-6 !py-3 !text-xs md:!inline-flex">
              <span className="sheen" aria-hidden="true" />
              Shop Now
            </Link>
            <button
              onClick={() => setOpen(!open)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              className="grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-line text-star lg:hidden"
            >
              {open ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-[90] flex flex-col items-center justify-center gap-8 bg-space/95 backdrop-blur-xl transition-opacity duration-400 lg:hidden ${
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        {LINKS.map((l, i) => (
          <Link
            key={l.label}
            href={l.href}
            onClick={() => setOpen(false)}
            className="font-display text-2xl uppercase tracking-wide text-star transition-colors hover:text-cyan"
            style={{ transitionDelay: `${i * 40}ms` }}
          >
            {l.label}
          </Link>
        ))}
        <Link href="/collections" onClick={() => setOpen(false)} className="btn-primary">
          <span className="sheen" aria-hidden="true" />
          Shop Now
        </Link>
      </div>

      <CartDrawer />
    </>
  );
}
