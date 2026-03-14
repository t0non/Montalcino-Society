
import type {Metadata} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Montalcino Society | Members\' Club',
  description: 'O clube exclusivo de alta perfumaria para homens e mulheres que não aceitam o comum.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,400..900;1,400..900&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-forest-green">{children}</body>
    </html>
  );
}
