import './globals.css';

export const metadata = {
  title: 'Range Guest Check-in',
  description: 'Minimal prototype',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head />
      <body className="min-h-screen  bg-blue-500 text-white">
        <div className="mx-auto max-w-5xl p-6 pt-8">{children}</div>
      </body>
    </html>
  );
}
