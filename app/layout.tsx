import type { Metadata } from "next";
import { Inter, Instrument_Serif } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  weight: "400",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "levy.trade | Social Perp Trading on Telegram",
  description:
    "Trade perpetuals on Hyperliquid with your friends. Copy trades, share alpha, and compete in your Telegram group.",
  openGraph: {
    title: "levy.trade | Social Perp Trading on Telegram",
    description:
      "Trade perpetuals on Hyperliquid with your friends. Copy trades, share alpha, and compete in your Telegram group.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "levy.trade | Social Perp Trading on Telegram",
    description:
      "Trade perpetuals on Hyperliquid with your friends. Copy trades, share alpha, and compete in your Telegram group.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${instrumentSerif.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
