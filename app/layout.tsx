import type { Metadata } from "next";
import { Inter, Instrument_Serif } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import DarkProvider from "@/components/DarkProvider";
import PointerCursor from "@/components/PointerCursor";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const instrument = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Sanya Yadav — Marketing Professional",
  description: "CRM campaigns, WhatsApp marketing and brand activation for India's kirana retail ecosystem.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${instrument.variable}`}>
      <body>
        <DarkProvider>
          <SmoothScroll>{children}</SmoothScroll>
          <PointerCursor />
        </DarkProvider>
      </body>
    </html>
  );
}
