import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import "katex/dist/katex.min.css";
import { LayoutClient } from "./layout-client";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Physical AI & Humanoid Robotics",
  description: "An AI-Native Engineering Textbook covering robotics, simulation, perception, and embodied intelligence",
  keywords: ["robotics", "AI", "humanoid", "physical AI", "machine learning"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} font-sans bg-off-white text-carbon-black`}>
        <LayoutClient>{children}</LayoutClient>
      </body>
    </html>
  );
}