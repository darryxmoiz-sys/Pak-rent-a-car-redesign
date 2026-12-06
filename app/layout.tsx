import type { Metadata } from "next";
import { Barlow_Condensed, DM_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StickyBar from "@/components/StickyBar";
import LogoReveal from "@/components/LogoReveal";
import CookieBanner from "@/components/CookieBanner";
import Analytics from "@/components/Analytics";
import { businessLd } from "@/lib/seo";

const display = Barlow_Condensed({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-display" });
const body = DM_Sans({ subsets: ["latin"], variable: "--font-body" });
const desc = "Car, van and coaster rental with a driver in Lahore. Tours to the northern areas and wedding cars. Open 24 hours a day.";
export const metadata: Metadata = {
  metadataBase: new URL("https://pakrentacar.com.pk"),
  title: { default: "PAK Rent A Car & Tours | Car Rental with Driver in Lahore", template: "%s | PAK Rent A Car & Tours" },
  description: desc,
  openGraph: { title: "PAK Rent A Car & Tours", description: desc, url: "/", siteName: "PAK Rent A Car & Tours", images: [{ url: "/og.jpg", width: 1200, height: 630 }], type: "website", locale: "en_PK" },
  twitter: { card: "summary_large_image", title: "PAK Rent A Car & Tours", description: desc, images: ["/og.jpg"] },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="font-sans antialiased"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(businessLd) }} /><LogoReveal /><Header /><main>{children}</main><Footer /><StickyBar /><CookieBanner /><Analytics /></body>
    </html>
  );
}
