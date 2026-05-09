// src/app/layout.tsx
// Root layout — wraps all pages with fonts, metadata, and toast notifications

import type { Metadata } from 'next';
import { Toaster } from 'react-hot-toast';
import './globals.css';

export const metadata: Metadata = {
  title: "Piccolo Potato's | Kumpir fait avec passion 🥔",
  description:
    "Commandez votre Kumpir chargé de saveurs à Hammam Lif. Piccolo Potato's — la passion du kumpir authentique, fait avec amour pour notre communauté.",
  keywords: ['kumpir', 'Hammam Lif', 'Piccolo Potatos', 'commande', 'fast food', 'tunisie'],
  icons: { icon: '/favicon.ico' },
  openGraph: {
    title: "Piccolo Potato's",
    description: 'Kumpir fait avec passion — Hammam Lif 🥔🧀',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <head>
        {/* Preload Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased">
        {children}
        {/* Toast notifications — positioned top-center */}
        <Toaster
          position="top-center"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#064e3b',
              color: '#fdf8f0',
              border: '1px solid #065f46',
              borderRadius: '12px',
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '14px',
              fontWeight: '500',
              padding: '12px 18px',
              boxShadow: '0 10px 40px rgba(0,0,0,0.4)',
            },
            success: {
              iconTheme: { primary: '#10b981', secondary: '#022c22' },
            },
            error: {
              iconTheme: { primary: '#ef4444', secondary: '#022c22' },
            },
          }}
        />
      </body>
    </html>
  );
}
