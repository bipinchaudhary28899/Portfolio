import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/ui/Navbar";
import LoadingWrapper from "@/components/ui/LoadingWrapper";
import { ThemeProvider } from "@/context/ThemeContext";
import { CurrencyProvider } from "@/context/CurrencyContext";
import { DexyAssistant } from "@/components/ui/DexyAssistant";
import { ScrollRefresher } from "@/components/ui/ScrollRefresher";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"], display: "swap" });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  title: "Bipin Chaudhary | Full Stack AI Engineer",
  description: "Full Stack AI Engineer building scalable web systems with clean architecture and measurable impact.",
  keywords: ["Full Stack AI Engineer", "React", "Next.js", "TypeScript", "Node.js", "Bipin Chaudhary"],
  authors: [{ name: "Bipin Chaudhary" }],
  openGraph: {
    title: "Bipin Chaudhary | Full Stack AI Engineer",
    description: "Building scalable web systems that drive results and turn visitors into customers.",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
  twitter: {
    card:        "summary_large_image",
    title:       "Bipin Chaudhary | Full Stack AI Engineer",
    description: "Building scalable web systems that drive results and turn visitors into customers.",
    images:      ["/opengraph-image"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head />
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <ThemeProvider>
          <CurrencyProvider>
            <LoadingWrapper>
              <Navbar />
              <main style={{ overflowX: "clip" }}>{children}</main>
              <ScrollRefresher />
              <DexyAssistant />
            </LoadingWrapper>
          </CurrencyProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
