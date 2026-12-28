import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";

import { siteConfig } from "@/config/site.config";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import AnimationProvider from "@/providers/AnimationProvider";
import SmoothScrollProvider from "@/providers/SmoothScrollProvider";
import PersonStructuredData from "@/components/seo/PersonStructuredData";

import "./globals.css";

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

const entranceInitializationScript = `
  (function () {
    try {
      if (window.location.pathname !== "/") {
        return;
      }

      if (
        window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches
      ) {
        return;
      }

      var introCompleted = false;

      try {
        introCompleted =
          window.sessionStorage.getItem(
            "dsr-intro-completed"
          ) === "true";
      } catch (error) {
        // Continue if browser storage is unavailable.
      }

      if (introCompleted) {
        return;
      }

      document.documentElement.setAttribute(
        "data-dsr-entrance",
        "pending"
      );

      // Emergency fallback if initialization fails.
      window.setTimeout(function () {
        document.documentElement.removeAttribute(
          "data-dsr-entrance"
        );
      }, 15000);

    } catch (error) {
      document.documentElement.removeAttribute(
        "data-dsr-entrance"
      );
    }
  })();
`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),

  title: {
    default: siteConfig.metadata.title,
    template: `%s | ${siteConfig.author.name}`,
  },

  description: siteConfig.metadata.description,
  applicationName: siteConfig.name,
  keywords: [...siteConfig.metadata.keywords],

  alternates: {
    canonical: "/",
  },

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

    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    type: "website",
    url: siteConfig.url,
    locale: siteConfig.metadata.locale,
    siteName: siteConfig.name,
    title: siteConfig.metadata.title,
    description: siteConfig.metadata.description,
  },

  twitter: {
    card: "summary_large_image",
    title: siteConfig.metadata.title,
    description: siteConfig.metadata.description,
  },

  category: "technology",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: siteConfig.theme.backgroundColor,
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang={siteConfig.metadata.language}
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetBrainsMono.variable} h-full antialiased`}
    >
      <head>
        <script
          id="dsr-entrance-initialization"
          dangerouslySetInnerHTML={{
            __html: entranceInitializationScript,
          }}
        />
      </head>

      <body className="flex min-h-full flex-col">
        <PersonStructuredData />

        <AnimationProvider>
          <SmoothScrollProvider>
            <a
              href="#main-content"
              className="fixed left-4 top-4 z-[9999] -translate-y-24 rounded-lg bg-[var(--color-surface-elevated)] px-5 py-3 text-sm font-medium text-[var(--color-text-primary)] transition-transform focus:translate-y-0"
            >
              Skip to main content
            </a>

            <Header />

            <div
              id="main-content"
              tabIndex={-1}
              className="flex flex-1 flex-col pt-[var(--header-height)]"
            >
              {children}
            </div>

            <Footer />
          </SmoothScrollProvider>
        </AnimationProvider>
      </body>
    </html>
  );
}