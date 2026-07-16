'use client';

/**
 * App-wide client providers: Lenis smooth scrolling (synced with GSAP
 * ScrollTrigger) and the collector store (cart + wishlist, persisted
 * to localStorage — swap for Shopify cart mutations when going headless).
 */

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ------------------------------------------------------------------ */
/* Collector store                                                     */
/* ------------------------------------------------------------------ */

interface Store {
  cart: Record<string, number>;
  wishlist: string[];
  cartCount: number;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  addToCart: (handle: string) => void;
  removeFromCart: (handle: string) => void;
  toggleWishlist: (handle: string) => void;
}

const StoreContext = createContext<Store | null>(null);

export const useStore = () => {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within Providers');
  return ctx;
};

export default function Providers({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<Record<string, number>>({});
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const hydrated = useRef(false);

  useEffect(() => {
    try {
      const c = localStorage.getItem('stc-cart');
      const w = localStorage.getItem('stc-wishlist');
      if (c) setCart(JSON.parse(c));
      if (w) setWishlist(JSON.parse(w));
    } catch {}
    hydrated.current = true;
  }, []);

  useEffect(() => {
    if (!hydrated.current) return;
    localStorage.setItem('stc-cart', JSON.stringify(cart));
    localStorage.setItem('stc-wishlist', JSON.stringify(wishlist));
  }, [cart, wishlist]);

  const addToCart = useCallback((handle: string) => {
    setCart((c) => ({ ...c, [handle]: (c[handle] ?? 0) + 1 }));
    setCartOpen(true);
  }, []);

  const removeFromCart = useCallback((handle: string) => {
    setCart((c) => {
      const next = { ...c };
      delete next[handle];
      return next;
    });
  }, []);

  const toggleWishlist = useCallback((handle: string) => {
    setWishlist((w) =>
      w.includes(handle) ? w.filter((h) => h !== handle) : [...w, handle],
    );
  }, []);

  const cartCount = useMemo(
    () => Object.values(cart).reduce((a, b) => a + b, 0),
    [cart],
  );

  /* ---------------- Lenis + ScrollTrigger ---------------- */
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (prefersReducedMotion()) return;

    const lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 1 });
    lenis.on('scroll', ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  const value = useMemo<Store>(
    () => ({
      cart,
      wishlist,
      cartCount,
      cartOpen,
      setCartOpen,
      addToCart,
      removeFromCart,
      toggleWishlist,
    }),
    [cart, wishlist, cartCount, cartOpen, addToCart, removeFromCart, toggleWishlist],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}
