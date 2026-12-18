
import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";
import PageTransition from "@/components/PageTransition";

export const metadata: Metadata = {
  title: "Umar Alli — Product Designer",
  description:
    "Portfolio of Umar Alli, Product Designer (UI/UX), exploring digital products, interfaces and thoughtful user experiences.",
  metadataBase: new URL("https://umaralli.vercel.app"),
  openGraph: {
    title: "Umar Alli — Product Designer",
    description: "Selected product design work and explorations by Umar Alli.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body id="top">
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
