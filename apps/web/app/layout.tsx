import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import Sidebar from "@/components/sidebar";
import { Suspense } from "react";
import { Toaster } from "sonner";

import { ThemeProvider } from "@/components/ThemeProvider";

// Phase 1: Apply Typography (Geist Mono from image_10.png)
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CSS-Forge | Forging Beautiful UI with Tailwind v4",
  description: "The Developer's Marketplace for Tailwind v4 Components.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <body className="flex flex-col min-h-screen selection:bg-teal-500/30">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <Toaster position="top-right" theme="dark" richColors />
          <Navbar />
          <div className="flex flex-1 pt-16"> {/* 16 is Navbar height */}
            <Suspense fallback={<div className="w-64 border-r border-slate-800 bg-slate-950/50 hidden lg:block" />}>
              <Sidebar />
            </Suspense>
            <main className="flex-1 lg:ml-64 p-4 md:p-8"> {/* 64 is Sidebar width */}
              {children}
            </main>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
