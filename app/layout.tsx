import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { SiteChrome } from "@/components/layout/site-chrome";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "https://ezeikeohandefo.org"),
  title: "Ezeikeoha Ndefo Family | United by Heritage",
  description:
    "Welcome to the official digital home of the Ezeikeoha Ndefo Family. A place where our heritage is preserved, our bonds are strengthened, and generations come together to build a lasting legacy.",
  keywords: [
    "Ezeikeoha Ndefo",
    "Ezeikeoha Family",
    "Ndefo Family",
    "African Family Heritage",
    "Family Management System",
    "Family Branches",
    "Ancestral Legacy",
  ],
  authors: [{ name: "Ezeikeoha Ndefo Central Secretariat" }],
  openGraph: {
    title: "Ezeikeoha Ndefo Family | United by Heritage",
    description:
      "Welcome to the digital home of the Ezeikeoha Ndefo Family. Where our heritage is preserved, our bonds are strengthened, and generations come together to build a lasting legacy.",
    url: "https://ezeikeohandefo.org",
    siteName: "Ezeikeoha Ndefo Family",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/images/family-logo.jpg",
        width: 500,
        height: 500,
        alt: "Ezeikeoha Ndefo Family Emblem",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ezeikeoha Ndefo Family | United by Heritage",
    description:
      "United in Heritage. Stronger Together. Building a Lasting Legacy.",
    images: ["/images/family-logo.jpg"],
  },
  icons: {
    icon: "/icon.svg",
    apple: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="min-h-screen flex flex-col bg-sand text-charcoal antialiased selection:bg-forest selection:text-gold">
        {/* Skip to main content for accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 z-[100] px-4 py-2 bg-gold text-forest-dark font-bold rounded shadow-lg"
        >
          Skip to main content
        </a>

        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
