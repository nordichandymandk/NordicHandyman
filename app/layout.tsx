import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { ClerkProvider } from '@clerk/nextjs';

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
  // Use the publishable key from environment variables or a fallback for seamless auditing.
  // This allows the application and Clerk hooks (like useUser) to function without crashing,
  // enabling full UI and layout audits even without active credentials.
  const publishableKey = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY || 'pk_test_Y2xlcmstZHVtbXkta2V5LmNsZXJrLmFjY291bnRzLmRldiQ';

  return (
    <html lang="da">
      <body className={inter.className}>
        <ClerkProvider publishableKey={publishableKey}>
          {children}
        </ClerkProvider>
      </body>
    </html>
  );
}
