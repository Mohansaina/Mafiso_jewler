import type { Metadata } from "next";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";

export const metadata: Metadata = {
  title: "Mafioso Jewelz | Luxury Watch & Jewelry Acquisition House",
  description: "Private watch sourcing, rare timepieces, diamond watches, and bespoke fine jewelry. Connecting high-net-worth individuals and serious collectors with hard-to-find pieces globally.",
  keywords: [
    "Mafioso Jewelz",
    "luxury watch dealer",
    "watch acquisition UK",
    "private sourcing network",
    "rare timepieces",
    "diamond watches",
    "fine jewelry",
    "buy sell trade watches"
  ],
  authors: [{ name: "Mafioso Jewelz Sourcing Network" }],
  openGraph: {
    title: "Mafioso Jewelz | Luxury Watch & Jewelry Sourcing",
    description: "Your gateway to acquiring exclusive timepieces and fine jewelry. Enter the private vault.",
    type: "website",
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mafioso Jewelz | Luxury Sourcing",
    description: "Acquire the world's most exclusive watches and fine jewelry.",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
