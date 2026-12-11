import type { Metadata } from "next";
import localFont from "next/font/local";
import { siteContent } from "@/data/content";
import "@/styles/globals.css";

const inter = localFont({
  src: "./fonts/Inter-Variable.woff2",
  weight: "400 700",
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: siteContent.seo.title,
  description: siteContent.seo.description,
  metadataBase: new URL(siteContent.seo.url),
  openGraph: {
    title: siteContent.seo.title,
    description: siteContent.seo.description,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteContent.seo.title,
    description: siteContent.seo.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-void font-sans text-soft-white antialiased selection:bg-crimson/30 selection:text-soft-white">
        {children}
      </body>
    </html>
  );
}
