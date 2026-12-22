import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { BetSlipProvider } from "@/store/BetSlipContext";
import Header from "@/components/Header";
import BetSlip from "@/components/BetSlip";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "GrokSports | Soccer Sportsbook Demo",
  description: "Full-featured soccer sportsbook demo - simulated money only",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-[var(--background)] text-[var(--foreground)] antialiased">
        <BetSlipProvider>
          <Header />
          <div className="flex flex-1 overflow-hidden">
            <main className="flex-1 overflow-y-auto p-4 md:p-6">{children}</main>
            <aside className="hidden lg:block w-[340px] border-l border-[var(--border)] bg-[var(--card)]">
              <BetSlip />
            </aside>
          </div>
        </BetSlipProvider>
      </body>
    </html>
  );
}
