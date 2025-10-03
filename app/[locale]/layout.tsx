import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "TrackShip - Echtzeit-Paketverfolgung weltweit",
  description: "Verfolgen Sie Ihre Pakete in Echtzeit mit über 50 Versanddienstleistern weltweit. Intelligentes Multi-Carrier-Tracking mit sofortigen Updates.",
  keywords: "Paketverfolgung, Sendungsverfolgung, DHL, FedEx, UPS, Tracking, Echtzeit",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <body className={`${inter.variable} font-sans antialiased`}>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
