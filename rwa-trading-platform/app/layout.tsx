import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import BottomNavigation from "@ui/components/navigation/BottomNavigation";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "RWA Trading Platform",
  description: "Silver Sage Edition – Trade Real World Assets",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>
        {/* Main content with padding bottom to avoid overlap with fixed nav */}
        <div style={{ paddingBottom: '80px' }}>
          {children}
        </div>
        <BottomNavigation />
      </body>
    </html>
  );
}
