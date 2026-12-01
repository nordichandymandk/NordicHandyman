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
  title: 'Nordic Handyman — Tosproget ejendomspleje, fastprispakker & erhvervsaftaler | Storkøbenhavn',
  description:
    'Indflytningsklare fastprispakker (inkl. moms), flyttesyn-klargøring, månedlige kontor-/udlejeraftaler (ekskl. moms) og 15-min. Photo-to-Quote i Storkøbenhavn. CVR: 45009769.',
  icons: {
    icon: '/images/Nordic Logo.png',
  },
  openGraph: {
    title: 'Nordic Handyman — Tosproget ejendomspleje & fastprispakker i Storkøbenhavn',
    description:
      'Fastprispakker og månedlige vedligeholdelsesaftaler på dansk og engelsk i København, Frederiksberg, Nordhavn, Lyngby og Hellerup.',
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
