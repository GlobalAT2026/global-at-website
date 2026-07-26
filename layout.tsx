import type { Metadata } from "next";
import "./globals.css";
import { siteConfig } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "GLOBAL A&T | School Transportation & Mobility",
  description: "Safe, reliable school transportation and mobility support in the United States. Driver and monitor opportunities available.",
  keywords: ["school transportation", "student transportation", "school drivers", "transportation monitors", "Philadelphia transportation"],
  openGraph: {
    title: "GLOBAL A&T",
    description: siteConfig.slogan,
    type: "website",
    images: ["/global-at-logo.png"]
  },
  icons: { icon: "/global-at-symbol.png" }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
