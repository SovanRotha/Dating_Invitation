import type { Metadata, Viewport } from "next";
import { Dancing_Script, Fasthand, Kantumruy_Pro, Noto_Serif_Khmer, Playfair_Display, Poppins } from "next/font/google";
import type { ReactNode } from "react";
import { InvitationProvider } from "@/providers/invitation-provider";
import { AudioProvider } from "@/providers/audio-provider";
import "./globals.css";

const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-poppins" });
const dancing = Dancing_Script({ subsets: ["latin"], variable: "--font-dancing" });
const khmerHeading = Noto_Serif_Khmer({ subsets: ["khmer"], variable: "--font-khmer-heading", preload: false });
const khmerBody = Kantumruy_Pro({ subsets: ["khmer"], variable: "--font-khmer-body", preload: false });
const khmerHand = Fasthand({ subsets: ["khmer"], weight: "400", variable: "--font-khmer-hand", preload: false });
const fonts = [playfair, poppins, dancing, khmerHeading, khmerBody, khmerHand].map((f) => f.variable).join(" ");

export const metadata: Metadata = {
  title: "Something special for you",
  description: "A little surprise, made just for you.",
  // This is private: keep it out of search engines.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#FCE7EF", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={fonts} suppressHydrationWarning>
      <body>
        <InvitationProvider>
          <AudioProvider>{children}</AudioProvider>
        </InvitationProvider>
      </body>
    </html>
  );
}
