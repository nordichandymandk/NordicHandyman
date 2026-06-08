import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { LanguageProvider } from '@/components/language-provider';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Nordic Handyman - Kompromisløs ejendomsservice til Danmarks mest eksklusive adresser',
  description: 'Diskret ambassadevedligeholdelse, parkpleje og premium bilpleje i Hellerup og på Strandvejen.',
  icons: {
    icon: '/images/Nordic Logo.png',
  },
  openGraph: {
    title: 'Nordic Handyman - Eksklusiv Ejendomsservice',
    description: 'Vi varetager dine værdier med absolut diskretion og tårnhøjt fagligt niveau.',
    images: [{ url: '/images/Hero section Cover - Nordic handyman .jpg' }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="da" className="light scroll-smooth">
      <body className={inter.className}>
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
