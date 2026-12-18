import type { Metadata } from "next";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SITE_OG } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  title: SITE_OG.title,
  description:
    "Aperion Advisory helps pharmaceutical manufacturers, investors and distributors enter Nigeria, plan product launches, assess partners and secure reliable supply.",
  icons: {
    icon: "/assets/favicon.png",
  },
  openGraph: SITE_OG,
  twitter: {
    card: "summary",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
