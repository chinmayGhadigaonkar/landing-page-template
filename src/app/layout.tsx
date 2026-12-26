import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter, Schibsted_Grotesk } from "next/font/google";
import { MotionConfig } from "motion/react";
import { ToastProvider } from "@/components/toast-provider";
import { ThemeProvider } from "@/components/theme-provider";
import { siteConfig } from "@/content/site";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const schibstedGrotesk = Schibsted_Grotesk({
  subsets: ["latin"],
  variable: "--font-schibsted-grotesk",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${siteConfig.brand.name} — Design & Engineering Studio`,
  description: siteConfig.hero.subheading,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-accent="cobalt"
      data-display-font="geist"
      className={`${geist.variable} ${inter.variable} ${schibstedGrotesk.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <body className="font-body antialiased bg-[var(--surface-color)] text-[var(--foreground-color)]">
        <MotionConfig reducedMotion="user">
          <ToastProvider>
            <ThemeProvider>{children}</ThemeProvider>
          </ToastProvider>
        </MotionConfig>
      </body>
    </html>
  );
}
