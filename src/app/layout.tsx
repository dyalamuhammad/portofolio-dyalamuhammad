import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Header from "./components/layout/header";
import Footer from "./components/layout/footer";
import ThemeProvider from "./components/theme-provider";
import CursorSpotlight from "./components/ui/cursor-spotlight";
import ScrollProgress from "./components/ui/scroll-progress";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Dyala Muhammad Panahpertama | Full Stack Web Developer",
  description:
    "Full Stack Web Developer with experience in Laravel, Next.js, Express.js, and PostgreSQL. Building scalable, responsive, and user-focused web applications.",

  manifest: "/manifest.webmanifest",

  icons: {
    icon: [
      { url: "/icons/icon-192.png", sizes: "192x192" },
      { url: "/icons/icon-512.png", sizes: "512x512" },
    ],
    apple: "/icons/apple-touch-icon.png",
  },

  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Dyala Portfolio",
  },

  openGraph: {
    title: "Dyala Muhammad Panahpertama | Full Stack Web Developer",
    description:
      "Full Stack Web Developer building scalable and user-focused web applications.",
    url: "https://portofolio-netxjs.vercel.app/",
    siteName: "Dyala Portfolio",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Dyala Muhammad Panahpertama Portfolio Preview",
      },
    ],
    locale: "id_ID",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body className={`${geist.variable} font-sans`}>
        <ThemeProvider>
          <CursorSpotlight />
          <ScrollProgress />
          <Header />
          <main className="pt-[16px]">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
