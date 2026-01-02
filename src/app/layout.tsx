import type { Metadata } from "next";
import { Montserrat, Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "HYDRASPARK - Find Your Electric Match",
  description: "The dating app that actually works. Swipe, match, vibe, and connect with real people nearby.",
  keywords: ["HYDRASPARK", "dating", "match", "chat", "relationships", "swipe"],
  authors: [{ name: "HYDRASPARK Team" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "HYDRASPARK - Find Your Electric Match",
    description: "The dating app that actually works",
    siteName: "HYDRASPARK",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "HYDRASPARK - Find Your Electric Match",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${montserrat.variable} ${inter.variable} font-sans antialiased bg-[#0f0f0f] text-white`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
