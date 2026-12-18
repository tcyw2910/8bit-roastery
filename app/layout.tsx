import type { Metadata } from "next";
import { Press_Start_2P, VT323 } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { CartDrawer } from "@/components/cart/CartDrawer";

const pressStart2P = Press_Start_2P({
  variable: "--font-press-start",
  weight: "400",
  subsets: ["latin"],
});

const vT323 = VT323({
  variable: "--font-vt323",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "8-Bit Roastery | RPG Specialty Coffee",
  description: "My very own pixel art coffee shop, built with Next.js 16 and Tailwind CSS.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${pressStart2P.variable} ${vT323.variable} h-full`}
    >
      <body className="min-h-full flex flex-col font-body">
        <Navbar />
        {children}
        <CartDrawer />
      </body>
      
    </html>
  );
}
