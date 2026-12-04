import type { Metadata } from "next";
import FloatingContact from "@/components/FloatingContact";
import "./globals.css";

export const metadata: Metadata = {
  title: "FORVEX DRIVES – Premium Pre-Owned Cars",
  description:
    "Discover handpicked pre-owned luxury, SUV and executive cars at FORVEX DRIVES. Verified service history, transparent pricing and dedicated support.",
  keywords: [
    "used luxury cars",
    "pre-owned cars",
    "Audi Q3",
    "Toyota Innova Crysta",
    "BMW 320d",
    "FORVEX DRIVES",
  ],
  openGraph: {
    title: "FORVEX DRIVES – Premium Pre-Owned Cars",
    description:
      "Handpicked pre-owned luxury, SUV and executive cars inspected for quality and performance.",
    url: "https://forvexdrives.ae",
    siteName: "FORVEX DRIVES",
    locale: "en_AE",
    type: "website",
  },
  icons: {
    icon: "/images/logo.png",
    shortcut: "/images/logo.png",
    apple: "/images/logo.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {children}
        <FloatingContact />
      </body>
    </html>
  );
}
