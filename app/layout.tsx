import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { SafeClerkProvider } from '@/components/safe-clerk-provider';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Hilfr - Expert Home Care with Automatic Tax Savings',
  description: 'Elite, vetted handymen for your home. We automatically report your 26% labor deduction to Skat.dk.',
  openGraph: {
    title: 'Hilfr - Expert Home Care with Automatic Tax Savings',
    description: 'Elite, vetted handymen for your home. We automatically report your 26% labor deduction to Skat.dk.',
    images: [{ url: 'https://images.pexels.com/photos/4963477/pexels-photo-4963477.jpeg?auto=compress&cs=tinysrgb&w=1200' }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SafeClerkProvider>
      <html lang="da" className="light">
        <body className={inter.className}>{children}</body>
      </html>
    </SafeClerkProvider>
  );
}
