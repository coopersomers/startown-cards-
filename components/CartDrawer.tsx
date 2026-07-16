'use client';

import Link from 'next/link';
import { useStore } from './Providers';
import { byHandle, money } from '@/lib/products';
import { CloseIcon, BoxIcon } from './Icons';

export default function CartDrawer() {
  const { cart, cartOpen, setCartOpen, removeFromCart } = useStore();
  const entries = Object.entries(cart)
    .map(([handle, qty]) => ({ product: byHandle(handle), qty }))
    .filter((e) => e.product);

  const subtotal = entries.reduce(
    (sum, e) => sum + (e.product!.price ?? 0) * e.qty,
    0,
  );

  return (
    <div
      aria-hidden={!cartOpen}
      className={`fixed inset-0 z-[120] ${cartOpen ? '' : 'pointer-events-none'}`}
    >
      {/* Scrim */}
      <div
        onClick={() => setCartOpen(false)}
        className={`absolute inset-0 bg-space/70 backdrop-blur-sm transition-opacity duration-400 ${
          cartOpen ? 'opacity-100' : 'opacity-0'
        }`}
      />
      {/* Panel */}
      <aside
        role="dialog"
        aria-label="Shopping cart"
        className={`absolute right-0 top-0 flex h-full w-[min(26rem,92vw)] flex-col border-l border-line bg-void/95 backdrop-blur-2xl transition-transform duration-500 ease-expo ${
          cartOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-line px-6 py-5">
          <h2 className="font-display text-sm uppercase tracking-[0.2em]">
            Your Vault Cart
          </h2>
          <button
            onClick={() => setCartOpen(false)}
            aria-label="Close cart"
            className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-line text-mist transition-colors hover:text-cyan"
          >
            <CloseIcon />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {entries.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
              <BoxIcon className="h-10 w-10 text-mist-dim" />
              <p className="text-sm text-mist">
                Your cart is empty — the grails are waiting.
              </p>
              <Link
                href="/collections"
                onClick={() => setCartOpen(false)}
                className="btn-ghost !px-6 !py-3 !text-xs"
              >
                Explore the Vault
              </Link>
            </div>
          ) : (
            <ul className="grid gap-4">
              {entries.map(({ product, qty }) => (
                <li
                  key={product!.handle}
                  className="glass flex items-center gap-4 rounded-2xl p-3.5"
                >
                  <span
                    aria-hidden="true"
                    className="h-14 w-11 flex-none rounded-lg border border-line"
                    style={{
                      background: `linear-gradient(160deg, ${product!.art.c1}, ${product!.art.c2})`,
                    }}
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-star">
                      {product!.name}
                    </p>
                    <p className="text-xs text-mist-dim">
                      Qty {qty} · {money(product!.price)}
                    </p>
                  </div>
                  <button
                    onClick={() => removeFromCart(product!.handle)}
                    aria-label={`Remove ${product!.name} from cart`}
                    className="cursor-pointer text-xs uppercase tracking-wider text-mist-dim transition-colors hover:text-cyan"
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {entries.length > 0 && (
          <div className="border-t border-line px-6 py-5">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-xs uppercase tracking-[0.2em] text-mist-dim">
                Subtotal
              </span>
              <span className="font-display text-lg text-gold tabular-nums">
                {money(subtotal)}
              </span>
            </div>
            <button className="btn-gold w-full" aria-label="Proceed to checkout">
              <span className="sheen" aria-hidden="true" />
              Secure Checkout
            </button>
            <p className="mt-3 text-center text-[0.68rem] text-mist-dim">
              Checkout connects to your Shopify storefront in production.
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}
