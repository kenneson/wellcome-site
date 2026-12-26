import type { Metadata, Viewport } from 'next';
import { Gabarito, Hanken_Grotesk } from 'next/font/google';
import './globals.css';
import { siteUrl } from './lib/site';

const display = Gabarito({ subsets: ['latin'], variable: '--font-display' });
const text = Hanken_Grotesk({ subsets: ['latin'], variable: '--font-text' });

const title = 'Wellcome | Tem lugar na mesa';
const description = 'Almoços, jantares e cafés na casa de quem gosta de cozinhar, perto de você. Reserve sua vaga pelo app ou abra a sua mesa.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: { title, description, type: 'website', locale: 'pt_BR', siteName: 'Wellcome' },
  twitter: { card: 'summary_large_image', title, description },
};

export const viewport: Viewport = { themeColor: '#FF8C42' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${display.variable} ${text.variable}`}>
      <body>{children}</body>
    </html>
  );
}
