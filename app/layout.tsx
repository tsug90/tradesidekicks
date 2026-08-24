import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://www.tradesidekicks.com"),
  title: "TradeSidekicks | Built for the people that build everything else",
  description: "The automated front-desk and AI voice receptionist engineered specifically for trade contractors.",
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
  openGraph: {
    title: "TradeSidekicks",
    description: "Built for the people that build everything else.",
    url: "https://www.tradesidekicks.com",
    siteName: "TradeSidekicks",
    images: [
      {
        url: "https://www.tradesidekicks.com/logo.png",
        width: 1200,
        height: 630,
        alt: "TradeSidekicks Logo",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "TradeSidekicks",
    description: "Built for the people that build everything else.",
    images: ["https://www.tradesidekicks.com/logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}