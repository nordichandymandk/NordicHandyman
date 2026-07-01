import './globals.css';
import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import { LanguageProvider } from '@/components/language-provider';
import { Toaster } from 'sonner';
import { SafeClerkProvider } from '@/components/safe-clerk-provider';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { LayoutWrapper } from '@/components/layout-wrapper';
import { Analytics } from '@vercel/analytics/next';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' });

export const metadata: Metadata = {
  metadataBase: new URL('https://nordichandyman.dk'),
  title: 'Nordic Handyman - Kompromisløs ejendomsservice til Danmarks mest eksklusive adresser',
  description: 'Diskret ambassadevedligeholdelse, parkpleje og eksklusiv flytning i Hellerup og på Strandvejen.',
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
    <html lang="da" className={`light scroll-smooth ${inter.variable} ${playfair.variable}`}>
      <body className={inter.className}>
        <SafeClerkProvider>
          <LanguageProvider>
            <Header />
            <LayoutWrapper>
              {children}
            </LayoutWrapper>
            <Footer />
            <Toaster position="top-right" />
          </LanguageProvider>
        </SafeClerkProvider>
        <Analytics />
      </body>
    </html>
  );
}
