
import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";

import { siteConfig } from "@/config/site.config";

import "./globals.css";

/* =========================================
   DSR PORTFOLIO — TYPOGRAPHY
   ========================================= */

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

/* =========================================
   APPLICATION METADATA
   ========================================= */

export const metadata: Metadata = {
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },

  description: siteConfig.description,

  applicationName: siteConfig.name,

  keywords: [...siteConfig.metadata.keywords],

  authors: [
    {
      name: siteConfig.author.name,
      url: siteConfig.social.github,
    },
  ],

  creator: siteConfig.author.name,

  publisher: siteConfig.author.name,

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    type: "website",
    locale: siteConfig.metadata.locale,
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
  },

  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
  },

  category: "technology",
};

/* =========================================
   VIEWPORT CONFIGURATION
   ========================================= */

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: siteConfig.theme.backgroundColor,
  colorScheme: "dark",
};

/* =========================================
   ROOT APPLICATION LAYOUT
   ========================================= */

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang={siteConfig.metadata.language}
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetBrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
