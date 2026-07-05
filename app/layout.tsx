import type { Metadata } from "next";
import { Share_Tech_Mono } from "next/font/google";
import "./globals.css";
import MatrixRain from "@/components/MatrixRain";

const terminalFont = Share_Tech_Mono({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-terminal",
});

export const metadata: Metadata = {
  title: "Caesar Cipher :: Terminal",
  description: "Encrypt and decrypt messages with a Caesar cipher, hacker-terminal style.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${terminalFont.variable} font-mono antialiased bg-terminal text-[color:var(--foreground)]`}>
        <MatrixRain />
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}
