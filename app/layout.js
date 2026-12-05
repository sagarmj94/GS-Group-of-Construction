import { Instrument_Sans, Manrope, Spline_Sans_Mono } from "next/font/google";
import StoreProvider from "@/lib/store/provider";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import JsonLd from "@/components/layout/JsonLd";
import { company, siteUrl } from "@/lib/data/company";
import "./globals.css";

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const splineMono = Spline_Sans_Mono({
  variable: "--font-spline-sans-mono",
  subsets: ["latin"],
  weight: ["500"],
  display: "swap",
});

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
        {/* Material Symbols used for brand icons across the design system */}
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0&display=swap"
        />
        <JsonLd />
      </head>
      <body
        className={`${instrumentSans.variable} ${manrope.variable} ${splineMono.variable} min-h-screen bg-surface font-body text-on-surface antialiased`}
      >
        <StoreProvider>
          <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </StoreProvider>
      </body>
    </html>
  );
}
