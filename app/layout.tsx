// File: app/layout.tsx

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer"; // <-- 1. Impor komponen Footer

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SINAWANG",
  description: "kumpulan proyek website pesantren",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen"> {/* Tambahan class untuk layout */}
        <Navbar />
        <main className="flex-grow">{children}</main> {/* Tambahan class untuk layout */}
        <Footer /> {/* <-- 2. Letakkan komponen Footer di sini */}
      </body>
    </html>
  );
}