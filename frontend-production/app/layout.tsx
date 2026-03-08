import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./providers";
import { TopHeader } from "@/components/layout/TopHeader";
import { BottomNav } from "@/components/layout/BottomNav";

export const metadata: Metadata = {
  title: "LinazGate - RWA Trading Platform",
  description: "Global home for tokenized real-world assets",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans text-charcoal-100">
        <Providers>
          <TopHeader />
          <main className="pb-20">{children}</main>
          <BottomNav />
        </Providers>
      </body>
    </html>
  );
}
