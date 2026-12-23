import type { Metadata, Viewport } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { siteUrl } from "@/lib/site-url";
import { latin } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Even Cargo: Empowering Women. Delivering Change.",
    template: "%s | Even Cargo",
  },
  description:
    "Since 2016, Even Cargo has been creating dignified employment opportunities for women in India's logistics and delivery ecosystem.",
  openGraph: { siteName: "Even Cargo", locale: "en_IN", type: "website" },
  twitter: { card: "summary_large_image", site: "@EvenCargo" },
};

export const viewport: Viewport = { themeColor: "#1353a7" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={latin.variable} data-scroll-behavior="smooth">
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
