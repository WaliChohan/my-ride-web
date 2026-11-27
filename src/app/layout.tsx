import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
  Space_Grotesk,
  Syne,
} from "next/font/google";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { OpeningPreloader } from "@/components/ui/OpeningPreloader";
import "./globals.css";

const displaySerif = Cormorant_Garamond({
  variable: "--font-display-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const displaySans = Syne({
  variable: "--font-display-sans",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const bodyFont = Plus_Jakarta_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const monoFont = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const accentFont = Space_Grotesk({
  variable: "--font-accent",
  subsets: ["latin"],
  weight: ["500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "MyRide.pk — Rent a Car in Lahore | 24/7 Service",
  description: "Reliable self-drive and chauffeur car rentals in Lahore, with 24/7 support and doorstep delivery.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${displaySerif.variable} ${displaySans.variable} ${bodyFont.variable} ${monoFont.variable} ${accentFont.variable}`}
    >
      <body className="min-h-screen overflow-x-clip bg-[#F3F5F8] font-sans text-[#0D0E12] antialiased">
        <SmoothScrollProvider>
          {children}
          <OpeningPreloader />
          <CustomCursor />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
