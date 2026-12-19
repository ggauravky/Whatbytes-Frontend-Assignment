import type { Metadata } from "next";
import { CartDrawer } from "@/components/CartDrawer";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Toaster } from "@/components/Toaster";
import "./globals.css";

const SITE_URL = "https://trove-store-alpha.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Trove — Everyday Tech, Apparel & Home",
    template: "%s | Trove",
  },
  description:
    "Curated tech, apparel, and everyday essentials designed with restraint.",
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Trove",
    title: "Trove — Everyday Tech, Apparel & Home",
    description:
      "Curated tech, apparel, and everyday essentials designed with restraint.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Trove — Everyday Tech, Apparel & Home",
    description:
      "Curated tech, apparel, and everyday essentials designed with restraint.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <Header />
        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
          {children}
        </main>
        <Footer />
        <CartDrawer />
        <Toaster />
      </body>
    </html>
  );
}
