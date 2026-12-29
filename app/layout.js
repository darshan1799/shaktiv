import { Archivo } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const archivo = Archivo({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-archivo',
  display: 'swap',
});

export const metadata = {
  title: 'SHAKTIV OVERSEAS | Cast LLDPE Stretch Film for UK Distribution',
  description:
    'Direct manufacturer export of 100% virgin cast LLDPE stretch film to UK and Europe. Hand and machine grades, ISPM-15 pallets, 20 MT CIF container loads.',
  icons: { icon: '/logo.png' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={archivo.variable}>
      <body className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
