import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { ActionBar } from "@/components/ActionBar";
import { RevealObserver } from "@/components/Motion";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import "./globals.css";

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const display = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Aquatron Irrigation - Expert Irrigation Repair, Maintenance, & Install",
    template: "%s · Aquatron Irrigation",
  },
  description:
    "Irrigation repair and installation for residential and commercial lawn sprinkler systems. Regular maintenance plans. Water saving systems.",
};

export const viewport: Viewport = {
  themeColor: "#0c2e24",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable}`}>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <ActionBar />
        <RevealObserver />
      </body>
    </html>
  );
}
