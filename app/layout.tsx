
import type { Metadata, Viewport } from "next";
import "./globals.css";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";
import PageTransition from "@/components/PageTransition";
import LoadingScreen from "@/components/LoadingScreen";

export const metadata: Metadata = {
  metadataBase: new URL("https://umar-alli.vercel.app"),

  title: {
    default: "Umar Alli — Product Designer",
    template: "%s | Umar Alli",
  },

  description:
    "Umar Alli is a Product Designer based in Lagos, Nigeria, working across digital product experiences, interface design and frontend development.",

  applicationName: "Umar Alli Portfolio",

  openGraph: {
    title: "Umar Alli — Product Designer",
    description:
      "Selected product design work, case studies and creative explorations by Umar Alli.",
    url: "https://umar-alli.vercel.app",
    siteName: "Umar Alli",
    locale: "en_NG",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Umar Alli — Product Designer",
    description:
      "Selected product design work, case studies and creative explorations by Umar Alli.",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f5f5f2",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body id="top">
        <LoadingScreen />

        <CustomCursor />

        <Header />

        <main>
          <PageTransition>{children}</PageTransition>
        </main>

        <Footer />
      </body>
    </html>
  );
}
