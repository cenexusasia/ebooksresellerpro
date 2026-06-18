import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "EbooksResellerPro | AI Courses & eBooks para sa Pilipino",
  description:
    "Matuto kumita gamit ang AI Tools. Prompt Engineering, AI Content Creation, AI Automation at AI Freelancing courses at eBooks para sa mga Pilipino.",
  keywords:
    "AI courses Philippines, AI eBooks, Kumita gamit AI, Prompt Engineering, AI Freelancing, online earning Philippines",
  openGraph: {
    title: "EbooksResellerPro | AI para sa Pilipino",
    description: "Kumita gamit ang AI Tools — Courses at eBooks para sa mga Pilipino",
    type: "website",
    locale: "en_PH",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-[#0a0a0f] text-[#f5f5f5]">
        {children}
      </body>
    </html>
  );
}
