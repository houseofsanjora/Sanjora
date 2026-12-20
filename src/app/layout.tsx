import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
export const metadata: Metadata = { title: "SANJORA — Objects for considered living", description: "Hand-poured candles, sculptural InstaCast objects and one-of-a-kind resin art." };
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
 return <html lang="en"><body><SiteHeader />{children}<SiteFooter /></body></html>;
}
