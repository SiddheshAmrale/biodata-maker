import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ClientBody from "./ClientBody";
import Script from "next/script";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Free Marriage Biodata Maker | Create Biodata Online",
  description: "Create a beautiful marriage biodata in minutes! Easy to use, fully customizable, elegantly designed templates. Just add your details, choose a template, and download your biodata PDF",
  keywords: "marriage biodata, biodata maker, matrimonial biodata, wedding biodata, biodata template",
  authors: [{ name: "Biodata Maker" }],
  creator: "Biodata Maker",
  publisher: "Biodata Maker",
  robots: "index, follow",
  openGraph: {
    title: "Free Marriage Biodata Maker | Create Biodata Online",
    description: "Create a beautiful marriage biodata in minutes! Easy to use, fully customizable, elegantly designed templates.",
    type: "website",
    locale: "en_US",
    siteName: "Biodata Maker",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Marriage Biodata Maker | Create Biodata Online",
    description: "Create a beautiful marriage biodata in minutes! Easy to use, fully customizable, elegantly designed templates.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <head>
        <Script
          crossOrigin="anonymous"
          src="//unpkg.com/same-runtime/dist/index.global.js"
        />
      </head>
      <body suppressHydrationWarning className="antialiased">
        <ClientBody>{children}</ClientBody>
      </body>
    </html>
  );
}
