import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "NexaForge — Enterprise Software Development Company",
    template: "%s | NexaForge",
  },
  description:
    "We design, build, and scale world-class software solutions for startups and enterprises. Custom software development, web & mobile apps, cloud, AI, and DevOps.",
  keywords: [
    "software development", "enterprise software", "web development", "mobile apps",
    "cloud solutions", "AI development", "DevOps", "Next.js", "React", "Pakistan"
  ],
  authors: [{ name: "NexaForge" }],
  openGraph: {
    title: "NexaForge — Enterprise Software Development",
    description: "Building scalable digital products for ambitious companies worldwide.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-[#0B0F19] text-[#F9FAFB] antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
