import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import FloatingFuel from "@/components/FloatingFuel";
import FuelMagicIntro from "@/components/FuelMagicIntro";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dreamfuel - Turn your passion into a business",
  description:
    "Dreamfuel helps students turn their hobbies and skills into business ideas with personalised roadmaps, budget planning, marketing and market trends.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        <FuelMagicIntro />
        <Navbar />
        <main className="mx-auto w-full max-w-5xl px-4 py-8">{children}</main>
        <FloatingFuel />

        <footer className="mx-auto max-w-5xl px-4 py-8 text-center text-xs text-[#716A75]">
          Dreamfuel gives AI-generated guidance, not professional financial or legal advice. Under 18? Involve a parent or
          guardian before spending money or selling anything.
        </footer>
      </body>
    </html>
  );
}