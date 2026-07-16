import type { Metadata } from 'next';
import Collections from '@/components/Collections';

export const metadata: Metadata = {
  title: 'The Vault — Shop All Cards',
  description:
    'Browse graded grails, sealed product, chase singles and mystery boxes across Pokémon, sports, One Piece, Magic, Yu-Gi-Oh! and Lorcana.',
};

export default function CollectionsPage() {
  return <Collections />;
}
