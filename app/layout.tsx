import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Leadership Summit 2025 | School Investiture Ceremony',
  description: 'Join us for the annual Leadership Summit and Investiture Ceremony celebrating our student councils and their vision for the future.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-theme="summit">
      <body className={`${inter.className} bg-base-100`}>{children}</body>
    </html>
  );
}