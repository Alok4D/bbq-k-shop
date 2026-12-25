import type { Metadata } from "next";
import { Playfair_Display } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/providers/StoreProvider";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: "BBQ K Shop — Authentic K-Beauty & Skincare in Bangladesh",
  description:
    "Shop 100% genuine Korean skincare and beauty products in Bangladesh — cleansers, serums, sunscreens & more.",
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={playfair.variable}>
      <body className="min-h-screen pb-[72px] antialiased md:pb-0">
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
