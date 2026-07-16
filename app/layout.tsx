import type { Metadata } from 'next';
import { Unbounded, Sora } from 'next/font/google';
import './globals.css';
import Providers from '@/components/Providers';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import CursorGlow from '@/components/CursorGlow';

const display = Unbounded({
  subsets: ['latin'],
  weight: ['400', '600', '800'],
  variable: '--font-display',
  display: 'swap',
});

const body = Sora({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://startowncards.com'),
  title: {
    default: 'Star Town Cards — Where Legends Are Collected',
    template: '%s · Star Town Cards',
  },
  description:
    'The ultimate destination for collectors. Graded grails, sealed vaults, Pokémon, sports cards, One Piece, Magic, Yu-Gi-Oh!, and Lorcana — curated by Star Town Cards.',
  openGraph: {
    title: 'Star Town Cards — Where Legends Are Collected',
    description:
      'Graded grails, sealed vaults, and the chase you will never forget.',
    type: 'website',
    siteName: 'Star Town Cards',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Star Town Cards — Where Legends Are Collected',
    description:
      'Graded grails, sealed vaults, and the chase you will never forget.',
  },
};

const orgJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Store',
  name: 'Star Town Cards',
  description:
    'High-end trading card retailer: Pokémon, sports cards, One Piece, Magic: The Gathering, Yu-Gi-Oh!, Lorcana, sealed products, graded cards and premium collectibles.',
  url: 'https://startowncards.com',
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="noise starfield-bg">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <Providers>
          <CursorGlow />
          <Nav />
          <main id="main">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
