import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { locales } from '@/i18n/request';

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "TrackShip - Echtzeit-Paketverfolgung weltweit",
  description: "Verfolgen Sie Ihre Pakete in Echtzeit mit über 50 Versanddienstleistern weltweit. Intelligentes Multi-Carrier-Tracking mit sofortigen Updates.",
  keywords: "Paketverfolgung, Sendungsverfolgung, DHL, FedEx, UPS, Tracking, Echtzeit",
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function RootLayout({
  children,
  params: { locale }
}: Readonly<{
  children: React.ReactNode;
  params: { locale: string };
}>) {
  // Valide que la locale est supportée
  if (!locales.includes(locale as any)) {
    notFound();
  }

  // Récupère les messages pour la locale actuelle
  const messages = await getMessages();

  return (
    <html lang={locale}>
      <body className={`${inter.variable} font-sans antialiased`}>
        <NextIntlClientProvider messages={messages}>
          <Header />
          {children}
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
