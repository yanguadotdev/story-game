import type { Metadata } from "next";
import { Geist, Geist_Mono, Host_Grotesk } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const hostGrotesk = Host_Grotesk({
  variable: "--font-host-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Story Game",
  description: "Juego de generacion de historia narractiva interactiva",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${hostGrotesk.variable} dark antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
