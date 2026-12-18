import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ByteNesiaHost - Hosting Murah Indonesia",
  description: "Hosting murah Indonesia dengan performa tinggi. NVMe SSD, full root access, dedicated resource.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className={`${inter.className} antialiased bg-[#06080f]`}>{children}</body>
    </html>
  );
}
