import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import '@fontsource/syne/400.css';
import '@fontsource/syne/500.css';
import '@fontsource/syne/800.css';
import '@fontsource/hanken-grotesk/400.css';
import '@fontsource/hanken-grotesk/500.css';
import './globals.css';
import { siteUrl } from '@/lib/url';

const title = 'Büşra Danışman, Flutter Developer';
const description =
  'Fikirleri, insanların keyifle kullanabileceği mobil deneyimlere dönüştüren Flutter geliştirici. Projeler, deneyim ve iletişim.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  authors: [{ name: 'Büşra Danışman', url: 'https://github.com/busradansmn' }],
  alternates: { canonical: '/' },
  openGraph: { title, description, url: '/', siteName: 'Büşra Danışman', locale: 'tr_TR', type: 'website' },
  twitter: { card: 'summary_large_image', title, description }
};
export const viewport: Viewport = { themeColor: '#0c0c0b' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}
