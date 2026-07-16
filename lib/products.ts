/**
 * Catalog data layer.
 *
 * This module is the single integration seam for commerce data. To go
 * headless with Shopify, replace the static PRODUCTS export with a
 * Storefront API fetch (products → map to `Product`) — every component
 * consumes only these types and helpers.
 */

export type Franchise =
  | 'pokemon'
  | 'sports'
  | 'one-piece'
  | 'magic'
  | 'yugioh'
  | 'lorcana';

export type Rarity = 'rare' | 'ultra' | 'secret' | 'grail';

export type Kind = 'graded' | 'sealed' | 'single' | 'mystery';

export interface Product {
  handle: string;
  name: string;
  franchise: Franchise;
  rarity: Rarity;
  kind: Kind;
  price: number;
  set: string;
  year: number;
  grade?: string;
  pop?: number;
  tagline: string;
  /** Generated art: gradient stops + glow color drive every visual. */
  art: { c1: string; c2: string; glow: string };
}

export interface FranchiseMeta {
  id: Franchise;
  name: string;
  tagline: string;
  c1: string;
  c2: string;
  glow: string;
}

export const RARITY_LABEL: Record<Rarity, string> = {
  rare: 'Holo Rare',
  ultra: 'Ultra Rare',
  secret: 'Secret Rare',
  grail: 'Grail',
};

export const RARITY_COLOR: Record<Rarity, string> = {
  rare: '#22D3EE',
  ultra: '#6D28D9',
  secret: '#E879F9',
  grail: '#F5C518',
};

export const FRANCHISES: FranchiseMeta[] = [
  {
    id: 'pokemon',
    name: 'Pokémon',
    tagline: 'Chase cards, vintage holos, and sealed nostalgia.',
    c1: '#FDE047',
    c2: '#2563EB',
    glow: '#FACC15',
  },
  {
    id: 'sports',
    name: 'Sports',
    tagline: 'Rookies, autos, and numbered parallels of legends.',
    c1: '#F87171',
    c2: '#1E3A8A',
    glow: '#FB7185',
  },
  {
    id: 'one-piece',
    name: 'One Piece',
    tagline: 'Manga rares and alt-arts from the Grand Line.',
    c1: '#F97316',
    c2: '#0EA5E9',
    glow: '#FB923C',
  },
  {
    id: 'magic',
    name: 'Magic: The Gathering',
    tagline: 'Reserved-list power and borderless masterpieces.',
    c1: '#A78BFA',
    c2: '#312E81',
    glow: '#8B5CF6',
  },
  {
    id: 'yugioh',
    name: 'Yu-Gi-Oh!',
    tagline: 'Ghost rares and first-edition icons of the duel.',
    c1: '#67E8F9',
    c2: '#581C87',
    glow: '#22D3EE',
  },
  {
    id: 'lorcana',
    name: 'Lorcana',
    tagline: 'Enchanted inks from the newest chase in the hobby.',
    c1: '#C084FC',
    c2: '#0C4A6E',
    glow: '#E879F9',
  },
];

export const PRODUCTS: Product[] = [
  {
    handle: 'charizard-base-psa10',
    name: 'Charizard Holo · Base Set',
    franchise: 'pokemon',
    rarity: 'grail',
    kind: 'graded',
    price: 24999,
    set: 'Base Set Unlimited',
    year: 1999,
    grade: 'PSA 10',
    pop: 812,
    tagline: 'The card that built the hobby. Gem-mint, case-fresh.',
    art: { c1: '#F97316', c2: '#7C2D12', glow: '#FB923C' },
  },
  {
    handle: 'pikachu-illustrator-tribute',
    name: 'Pikachu Promo · Full Art',
    franchise: 'pokemon',
    rarity: 'secret',
    kind: 'graded',
    price: 1899,
    set: 'Celebration Promo',
    year: 2021,
    grade: 'BGS 9.5',
    pop: 2410,
    tagline: 'A modern icon with vintage soul.',
    art: { c1: '#FDE047', c2: '#B45309', glow: '#FACC15' },
  },
  {
    handle: 'jordan-rookie-slab',
    name: 'Michael Jordan RC · Fleer',
    franchise: 'sports',
    rarity: 'grail',
    kind: 'graded',
    price: 18500,
    set: 'Fleer Basketball',
    year: 1986,
    grade: 'PSA 9',
    pop: 317,
    tagline: 'The rookie card. The GOAT. The vault centerpiece.',
    art: { c1: '#F87171', c2: '#7F1D1D', glow: '#FB7185' },
  },
  {
    handle: 'brady-auto-patch',
    name: 'Tom Brady Auto Patch /25',
    franchise: 'sports',
    rarity: 'secret',
    kind: 'single',
    price: 4250,
    set: 'National Treasures',
    year: 2017,
    tagline: 'On-card ink, game-worn patch, numbered to 25.',
    art: { c1: '#93C5FD', c2: '#1E3A8A', glow: '#60A5FA' },
  },
  {
    handle: 'luffy-gear5-alt-art',
    name: 'Luffy Gear 5 · Alt Art',
    franchise: 'one-piece',
    rarity: 'secret',
    kind: 'single',
    price: 1275,
    set: 'OP-05 Awakening',
    year: 2023,
    tagline: 'The Warrior of Liberation in manga-rare glory.',
    art: { c1: '#FDBA74', c2: '#7C2D12', glow: '#FB923C' },
  },
  {
    handle: 'shanks-leader-manga',
    name: 'Shanks Leader · Manga Rare',
    franchise: 'one-piece',
    rarity: 'ultra',
    kind: 'single',
    price: 689,
    set: 'OP-01 Romance Dawn',
    year: 2022,
    tagline: 'The Emperor of the sea, ink-splashed and stunning.',
    art: { c1: '#FCA5A5', c2: '#991B1B', glow: '#F87171' },
  },
  {
    handle: 'black-lotus-tribute',
    name: 'Serialized Lotus /500',
    franchise: 'magic',
    rarity: 'grail',
    kind: 'single',
    price: 8999,
    set: 'Magic 30th Anniversary',
    year: 2023,
    tagline: 'The most famous silhouette in card games, serialized.',
    art: { c1: '#C4B5FD', c2: '#312E81', glow: '#8B5CF6' },
  },
  {
    handle: 'blue-eyes-ghost-rare',
    name: 'Blue-Eyes White Dragon · Ghost',
    franchise: 'yugioh',
    rarity: 'secret',
    kind: 'single',
    price: 2150,
    set: 'Legend of Blue Eyes',
    year: 2020,
    grade: 'CGC 9.5',
    tagline: 'The ghost rare that haunts every duelist’s dreams.',
    art: { c1: '#A5F3FC', c2: '#164E63', glow: '#22D3EE' },
  },
  {
    handle: 'elsa-enchanted',
    name: 'Elsa, Spirit of Winter · Enchanted',
    franchise: 'lorcana',
    rarity: 'secret',
    kind: 'single',
    price: 1450,
    set: 'The First Chapter',
    year: 2023,
    tagline: 'The enchanted chase that froze the hobby.',
    art: { c1: '#BAE6FD', c2: '#0C4A6E', glow: '#67E8F9' },
  },
  {
    handle: 'evolving-skies-booster-box',
    name: 'Evolving Skies Booster Box',
    franchise: 'pokemon',
    rarity: 'ultra',
    kind: 'sealed',
    price: 749,
    set: 'Sword & Shield',
    year: 2021,
    tagline: 'The most chased modern sealed product. Factory fresh.',
    art: { c1: '#5EEAD4', c2: '#134E4A', glow: '#2DD4BF' },
  },
  {
    handle: 'op05-booster-box',
    name: 'OP-05 Booster Box · Sealed',
    franchise: 'one-piece',
    rarity: 'rare',
    kind: 'sealed',
    price: 329,
    set: 'Awakening of the New Era',
    year: 2023,
    tagline: 'Twenty-four packs between you and a Gear 5 pull.',
    art: { c1: '#FDE68A', c2: '#92400E', glow: '#FBBF24' },
  },
  {
    handle: 'vault-mystery-box',
    name: 'The Vault Mystery Box',
    franchise: 'magic',
    rarity: 'ultra',
    kind: 'mystery',
    price: 199,
    set: 'Star Town Exclusive',
    year: 2026,
    tagline: 'Every box holds a slab. One in ten holds a grail.',
    art: { c1: '#67E8F9', c2: '#3B1D8F', glow: '#22D3EE' },
  },
];

export const byHandle = (handle: string): Product | undefined =>
  PRODUCTS.find((p) => p.handle === handle);

export const related = (product: Product, count = 4): Product[] =>
  PRODUCTS.filter(
    (p) => p.handle !== product.handle && p.franchise === product.franchise,
  )
    .concat(PRODUCTS.filter((p) => p.franchise !== product.franchise))
    .filter((p, i, arr) => arr.indexOf(p) === i && p.handle !== product.handle)
    .slice(0, count);

export const money = (n: number): string =>
  n.toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  });
