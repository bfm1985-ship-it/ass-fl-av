import type { Metadata } from "next";
import { Cairo, Amiri } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  weight: ["400", "600", "700"],
});

const amiri = Amiri({
  variable: "--font-amiri",
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "روضة الأطفال السعيدة | Happy Kindergarten",
  description: "روضة أطفال متخصصة في تنمية مهارات الأطفال وتعليمهم بطريقة ممتعة وإبداعية. بيئة آمنة ومحفزة مع فريق تعليمي متخصص. Kindergarten specializing in developing children's skills with fun and creative learning methods.",
  keywords: ["روضة أطفال", "تعليم", "أطفال", "رياض أطفال", "الحضانة", "تربية", "المغرب", "kindergarten", "preschool", "nursery", "kids education"],
  authors: [{ name: "روضة الأطفال السعيدة" }],
  creator: "روضة الأطفال السعيدة",
  publisher: "روضة الأطفال السعيدة",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "ar_MA",
    url: "https://happy-kindergarten.ma",
    siteName: "روضة الأطفال السعيدة",
    title: "روضة الأطفال السعيدة | Happy Kindergarten",
    description: "روضة أطفال متخصصة في تنمية مهارات الأطفال وتعليمهم بطريقة ممتعة وإبداعية. بيئة آمنة ومحفزة مع فريق تعليمي متخصص.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "روضة الأطفال السعيدة - Happy Kindergarten",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "روضة الأطفال السعيدة | Happy Kindergarten",
    description: "روضة أطفال متخصصة في تنمية مهارات الأطفال وتعليمهم بطريقة ممتعة وإبداعية.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/manifest.json",
  themeColor: "#7c3aed",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#7c3aed" />
      </head>
      <body
        className={`${cairo.variable} ${amiri.variable} antialiased`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
