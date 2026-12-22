import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cortex | Protocol compiler",
  description: "Clinical protocol compiler engineering foundation",
};

export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
  return <html lang="en"><body>{children}</body></html>;
}
