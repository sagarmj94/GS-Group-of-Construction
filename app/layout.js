import { Suspense } from "react";
import StoreProvider from "@/lib/store/provider";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import JsonLd from "@/components/layout/JsonLd";
import NavigationProgress from "@/components/layout/NavigationProgress";
import { company, siteUrl } from "@/lib/data/company";
import "./globals.css";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${company.name} — Commercial, Residential & Infrastructure Construction`,
    template: `%s — ${company.name}`,
  },
  description: company.description,
  keywords: [
    "construction company",
    "general contractor",
    "commercial construction",
    "civil infrastructure",
    "Austin builders",
    "design-build",
  ],
  authors: [{ name: company.name }],
  creator: company.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: company.name,
    title: company.name,
    description: company.description,
  },
  twitter: {
    card: "summary_large_image",
    title: company.name,
    description: company.description,
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#252525",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@600;700&family=Manrope:wght@400;500;600;700&family=Spline+Sans+Mono:wght@500&family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0&display=swap"
        />
        <JsonLd />
      </head>
      <body className="min-h-screen bg-surface font-body text-on-surface antialiased">
        <StoreProvider>
          <div className="flex min-h-screen flex-col">
            <Suspense fallback={null}>
              <NavigationProgress />
            </Suspense>
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </StoreProvider>
      </body>
    </html>
  );
}
