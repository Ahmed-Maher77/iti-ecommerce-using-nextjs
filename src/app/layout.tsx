import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import './globals.css';

export const metadata: Metadata = {
  title: 'ShopSphere | Premium E-Commerce Store',
  description: 'Shop the latest products with premium quality, great discounts, and fast shipping on ShopSphere.',
  keywords: ['e-commerce', 'shopping', 'products', 'deals', 'discounts'],
  authors: [{ name: 'ShopSphere Team' }],
  creator: 'Ahmed Maher.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <body className="flex min-h-screen flex-col font-sans antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
