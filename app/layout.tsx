import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Nordic Handyman - Danmarks #1 Abonnementsløsning til hjemmevedligeholdelse',
  description: 'Få rutinemæssig vedligeholdelse med fokus på inspektioner, reparationer og forebyggende pleje. Undgå dyre reparationer og få eksklusive rabatter.',
  icons: {
    icon: '/images/Nordic Logo.png',
  },
  openGraph: {
    title: 'Nordic Handyman - Danmarks #1 Abonnementsløsning til hjemmevedligeholdelse',
    description: 'Få rutinemæssig vedligeholdelse med fokus på inspektioner, reparationer og forebyggende pleje.',
    images: [{ url: '/images/Hero section Cover - Nordic handyman .jpg' }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="da" className="light">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
