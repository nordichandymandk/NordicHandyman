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
  metadataBase: new URL('https://www.nordichandyman.dk'),
  title: 'Nordic Handyman — Bilingual Turnkey Property Care & Retainers | Greater Copenhagen',
  description:
    'Fixed-price move-in packages, deposit-back flyttesyn prep, monthly office/landlord retainers, and 15-minute photo-to-quote scoping in Greater Copenhagen.',
  icons: {
    icon: '/images/Nordic Logo.png',
  },
  openGraph: {
    title: 'Nordic Handyman — Bilingual Property Care & Turnkey Packages',
    description:
      'Fixed-price bilingual property care and recurring maintenance retainers in Copenhagen, Frederiksberg, Nordhavn, Lyngby, and Hellerup.',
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
