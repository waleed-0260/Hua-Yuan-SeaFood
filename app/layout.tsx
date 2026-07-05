import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CartSidebar from "@/components/cart/CartSidebar";
import { Toaster } from "@/components/ui/sonner";

const cormorant = Cormorant_Garamond({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Hua Yuan Seafood Restaurant 花苑海鲜酒家 | Cheras Plaza, KL",
  description:
    "Luxurious Cantonese seafood, elegant private rooms, and banquet-style dining at Hua Yuan Seafood Restaurant, Cheras Plaza, Kuala Lumpur. Part of the Moon Palace Group.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-ivory text-plum">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <CartSidebar />
        <Toaster />
      </body>
    </html>
  );
}
