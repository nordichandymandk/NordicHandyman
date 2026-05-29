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
  const publishableKey = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY;

  return (
    <html lang="da">
      <body className={inter.className}>
        {publishableKey ? (
          <ClerkProvider publishableKey={publishableKey}>
            {children}
          </ClerkProvider>
        ) : (
          <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
            <div className="max-w-md w-full bg-white p-8 rounded-xl shadow-sm border border-slate-200 text-center">
              <h1 className="text-xl font-bold text-slate-900 mb-2">Configuration Required</h1>
              <p className="text-slate-600 mb-6">
                Please set the <code>NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY</code> environment variable to enable authentication services.
              </p>
              <div className="text-sm text-slate-500 bg-slate-50 p-3 rounded-md text-left overflow-auto">
                <code>{`// .env.local\nNEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_...`}</code>
              </div>
            </div>
          </div>
        )}
      </body>
    </html>
  );
}
