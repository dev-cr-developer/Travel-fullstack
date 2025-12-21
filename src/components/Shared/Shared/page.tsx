
import { Geist, Geist_Mono } from "next/font/google";
import Header from "../Header";
import Footer from "../Footer";
import React from "react";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className={`${geistSans.variable} ${geistMono.variable}`}>
      <Header />
        <main>{children}</main>
      <Footer />
    </div>
  );
}
