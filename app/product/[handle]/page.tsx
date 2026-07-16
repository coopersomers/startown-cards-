import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ProductDetail from '@/components/ProductDetail';
import { PRODUCTS, byHandle, RARITY_LABEL } from '@/lib/products';

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ handle: p.handle }));
}

export function generateMetadata({
  params,
}: {
  params: { handle: string };
}): Metadata {
  const product = byHandle(params.handle);
  if (!product) return {};
  return {
    title: product.name,
    description: `${product.tagline} ${RARITY_LABEL[product.rarity]} · ${product.set} · ${product.year}.`,
    openGraph: {
      title: `${product.name} · Star Town Cards`,
      description: product.tagline,
    },
  };
}

export default function ProductPage({
  params,
}: {
  params: { handle: string };
}) {
  const product = byHandle(params.handle);
  if (!product) notFound();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.tagline,
    brand: { '@type': 'Brand', name: 'Star Town Cards' },
    offers: {
      '@type': 'Offer',
      price: product.price,
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ProductDetail product={product} />
    </>
  );
}
