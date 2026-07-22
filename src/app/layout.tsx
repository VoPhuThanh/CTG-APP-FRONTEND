import type { Metadata } from 'next';
import './globals.css';

import { Roboto, Roboto_Condensed } from 'next/font/google';

const robotoCondensed = Roboto_Condensed({
  subsets: ['latin', 'vietnamese'],
  display: 'swap',
  variable: '--font-roboto-condensed',
});

const roboto = Roboto({
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '700', '900'],
  variable: '--font-roboto',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'CITIGYM',
  description: 'CITIGYM public website',
};

type RootLayoutProps = {
  children: React.ReactNode;
};

export default function RootLayout({ children }: Readonly<RootLayoutProps>) {
  return (
    <html
      lang="vi"
      className={`${robotoCondensed.variable} ${roboto.variable} antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-screen font-sans antialiased">{children}</body>
    </html>
  );
}
