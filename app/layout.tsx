import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata, Viewport } from "next";
import { Archivo, Martian_Mono } from "next/font/google";
import type { ReactNode } from "react";
import { DESCRIPTION, SITE_URL } from "@/lib/site";
import "./globals.css";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo", display: "swap" });
const martian = Martian_Mono({ subsets: ["latin"], axes: ["wdth"], variable: "--font-martian", display: "swap" });

const title = "discord.rt, a Discord bot library for Rattle";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: "%s | discord.rt" },
  description: DESCRIPTION,
  openGraph: { title, description: DESCRIPTION, type: "website", siteName: "discord.rt" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#ff6b60", colorScheme: "dark" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${archivo.variable} ${martian.variable}`}>
      <body>
        <a href="#content" className="sr-only z-50 rounded-md bg-aubergine px-4 py-2 font-semibold text-shell focus:not-sr-only focus:fixed focus:left-4 focus:top-3">
          Skip to the content
        </a>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
