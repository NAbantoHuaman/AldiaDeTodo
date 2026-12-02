import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CookieConsent from "@/components/CookieConsent";
import { Toaster } from 'sonner';
import { GoogleAnalytics } from '@next/third-parties/google';

import "./globals.css";

import { Inter, Outfit } from "next/font/google";
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "AldiaDeTodo - Guías, Herramientas y Artículos en Español",
    template: "%s | AldiaDeTodo",
  },
  description: "Guías prácticas, herramientas interactivas gratuitas y artículos en español sobre finanzas personales, productividad, tecnología, salud y crecimiento personal.",
  keywords: ["crecimiento personal", "productividad", "finanzas personales", "tecnología", "herramientas online", "guías prácticas", "salud mental", "hábitos", "artículos en español"],
  authors: [{ name: "Néstor Abanto Huamán" }],
  creator: "Néstor Abanto Huamán",
  metadataBase: new URL("https://aldiadetodo.com"),
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: "https://aldiadetodo.com",
    siteName: "AldiaDeTodo",
    title: "AldiaDeTodo - Guías, Herramientas y Artículos en Español",
    description: "Guías prácticas, calculadoras gratuitas y artículos en español sobre finanzas, productividad, tecnología y bienestar.",
  },
  twitter: {
    card: "summary_large_image",
    title: "AldiaDeTodo - Guías, Herramientas y Artículos en Español",
    description: "Guías prácticas, herramientas gratuitas y artículos sobre tecnología, finanzas, productividad y bienestar.",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <html lang="es" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5266241351956416"
          crossOrigin="anonymous"
        />
      </head>
      <body
        className={`${inter.variable} ${outfit.variable} antialiased font-inter text-slate-900 bg-white min-h-screen flex flex-col`}
        suppressHydrationWarning
      >
        <GoogleAnalytics gaId="G-SNE0YWHNQ4" />
        <Toaster position="bottom-right" toastOptions={{ style: { background: '#fff', color: '#0f172a', border: '1px solid #f1f5f9' } }} />
        <Navbar />
        <div className="flex-grow pt-16 md:pt-20 px-4 md:px-0">
          {children}
        </div>
        <Footer />
        <CookieConsent />
      </body>
    </html>
  );
}
