import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Guest check-in',
  description: 'Guest check-in for RRGC',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
