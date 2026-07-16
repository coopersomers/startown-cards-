import type { Metadata } from 'next';
import About from '@/components/About';

export const metadata: Metadata = {
  title: 'Our Story',
  description:
    'Collectors first, retailers second. The story of Star Town Cards and the standard behind the vault.',
};

export default function AboutPage() {
  return <About />;
}
