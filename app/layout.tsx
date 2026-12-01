import './globals.css';
import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import { LanguageProvider } from '@/components/language-provider';
import { Toaster } from 'sonner';
import { SafeClerkProvider } from '@/components/safe-clerk-provider';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { LayoutWrapper } from '@/components/layout-wrapper';
import { JsonLd } from '@/components/json-ld';
import { buildLocalBusinessSchema } from '@/lib/seo-schema';
import { Analytics } from '@vercel/analytics/next';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' });

export const metadata: Metadata = {
  metadataBase: new URL('https://www.nordichandyman.dk'),
  title: 'Nordic Handyman — Handyman, Fraflytning & Fast Ejendomsservice i København',
  description:
    'Faste priser på indflytningshjælp (inkl. moms), istandsættelse før flyttesyn og månedlige serviceaftaler (ekskl. moms) til virksomheder, udlejere og expats i Storkøbenhavn. CVR: 45009769.',
  icons: {
    icon: '/images/Nordic Logo.png',
  },
  openGraph: {
    title: 'Nordic Handyman — Handyman, Fraflytning & Fast Ejendomsservice i København',
    description:
      'English & Danish handyman, move-in IKEA assembly, move-out flyttesyn prep, and monthly office retainers across Greater Copenhagen.',
    images: [{ url: '/images/Hero section Cover - Nordic handyman .jpg' }],
  },
  alternates: {
    canonical: '/',
    languages: {
      'da-DK': '/da',
      'en-DK': '/en',
    },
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
        <JsonLd data={buildLocalBusinessSchema()} />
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
