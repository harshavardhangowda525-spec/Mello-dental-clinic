import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import Script from "next/script";
import type { ReactNode } from "react";
import { clinic, previewMode, siteUrl } from "@/config/clinic";
import "./globals.css";

const serif = Cormorant_Garamond({ subsets: ["latin"], weight: "variable", variable: "--font-cormorant", display: "swap" });
const sans = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });

const title = "Mello Dentistry | Dental Clinic in BTM Layout 2nd Stage, Bengaluru";
const description =
  "Mello Dentistry is a dental clinic in Mico Layout, BTM Layout 2nd Stage, Bengaluru. Personalized dental care in a calm setting. Request an appointment on +91 81475 84403.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "en_IN", url: "/", siteName: clinic.name, title, description },
  twitter: { card: "summary_large_image", title, description },
  robots: previewMode ? { index: false, follow: false } : { index: true, follow: true },
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION || undefined },
};

export const viewport: Viewport = { themeColor: "#263830", viewportFit: "cover" };

const gaId = process.env.NEXT_PUBLIC_GA_ID;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth" className={`${serif.variable} ${sans.variable}`}>
      <body>
        {children}
        {gaId && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="lazyOnload" />
            <Script id="ga" strategy="lazyOnload">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config',${JSON.stringify(gaId)});`}</Script>
          </>
        )}
      </body>
    </html>
  );
}
