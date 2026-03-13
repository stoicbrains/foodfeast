import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { BottomNav } from "@/components/layout/BottomNav";
import { AuthGuard } from "@/components/auth/AuthGuard";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Food Feast",
  description: "Food that hits different",
  themeColor: "#FF7A00",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#121212] flex justify-center min-h-screen relative overflow-x-hidden`}
      >
        <AuthGuard>
          <div className="w-full max-w-[1200px] mx-auto flex flex-col min-h-screen relative shadow-2xl bg-[#121212]">
            <Header />
            <main className="flex-1 pb-24 md:pb-8">
              {children}
            </main>
            <BottomNav />
          </div>
        </AuthGuard>
      </body>
    </html>
  );
}
