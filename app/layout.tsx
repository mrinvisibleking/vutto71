import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "VUTTO71 — Play. Explore. Enjoy.",
  description: "Discover free-to-play games, challenges and community at VUTTO71."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
