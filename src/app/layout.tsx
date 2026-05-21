import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { GoogleAnalytics, GoogleTagManager } from '@next/third-parties/google';
import FacebookPixelScript from "@/thirdparty/FacebookPixelScript";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "Code for Giants",
  description: "Aprenda a programar do jeito certo e sem enrolação",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}

        <GoogleAnalytics
          gaId="G-2N8HY6LD4F"
        />

        <GoogleTagManager
          gtmId="GTM-MJ68ND2P"
        />

        <FacebookPixelScript
          id="1755573711935665"
        />
      </body>
    </html>
  );
}
