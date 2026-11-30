import './globals.css';
import type { Metadata } from 'next';
import { Cormorant_Garamond, Jost } from 'next/font/google';
import { Providers } from '@/components/providers';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
});

const jost = Jost({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-jost',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://stevejnr.com'),
  title: 'Steve JNR Furnitures — Luxury Furniture for Modern Living',
  description:
    'Discover premium, handcrafted furniture for living rooms, bedrooms, dining, offices and luxury spaces. Steve JNR Furnitures — where elegance meets comfort.',
  keywords: ['luxury furniture', 'modern furniture', 'interior design', 'Steve JNR Furnitures'],
  openGraph: {
    title: 'Steve JNR Furnitures',
    description: 'Luxury furniture for modern living.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jost.variable}`}>
      <body className="font-sans">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
