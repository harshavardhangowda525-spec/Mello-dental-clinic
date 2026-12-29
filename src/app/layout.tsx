import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Noto_Serif_Kannada, Plus_Jakarta_Sans } from "next/font/google";
import { clinic } from "@/config/clinic";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileBar } from "@/components/MobileBar";
import { MotionRoot } from "@/components/MotionRoot";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });
// Newsreader (SIL Open Font License), reduced to its display size and regular weight.
const newsreader = localFont({ src: [{ path: "../fonts/newsreader-display.woff2", style: "normal", weight: "400" }, { path: "../fonts/newsreader-display-italic.woff2", style: "italic", weight: "400" }], variable: "--font-newsreader", display: "swap" });
const kannada = Noto_Serif_Kannada({ subsets: ["kannada"], weight: ["500"], variable: "--font-kannada", display: "swap", preload: false });

const title = "Meenakshi Dental Care | Dental clinic in Laggere, Bengaluru";
const description = "Patient-friendly dental care with Dr. Raghavendra in Parvathi Nagar, Laggere, Bengaluru. Request an appointment on WhatsApp, book through HealthPlix, or call +91 99801 66051.";

export const metadata: Metadata = {
  metadataBase: new URL(clinic.siteUrl),
  title: { default: title, template: "%s | Meenakshi Dental Care" },
  description,
  alternates: { canonical: "./" },
  robots: clinic.approved ? { index: true, follow: true } : { index: false, follow: false },
  openGraph: { type: "website", locale: "en_IN", siteName: clinic.name, title, description, url: "/", images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Meenakshi Dental Care, Laggere: Confidence begins with a healthy smile" }] },
  twitter: { card: "summary_large_image", title, description, images: ["/og.jpg"] },
  formatDetection: { telephone: false },
};
export const viewport: Viewport = { themeColor: "#101d36" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  name: clinic.name,
  alternateName: clinic.nameKn,
  url: clinic.siteUrl,
  image: `${clinic.siteUrl}/og.jpg`,
  telephone: "+919980166051",
  address: { "@type": "PostalAddress", streetAddress: "#1/153, Ground Floor, Parvathinagar Bus Stop, Besides Malleshwara Medicals, Parvathi Nagar, Laggere", addressLocality: "Bengaluru", addressRegion: "Karnataka", postalCode: "560058", addressCountry: "IN" },
  hasMap: clinic.mapsPage,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${jakarta.variable} ${newsreader.variable} ${kannada.variable}`}>
      <body>
        <a href="#main" className="btn btn-gold fixed left-4 top-4 z-[100] -translate-y-24 focus:translate-y-0">Skip to content</a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <MotionRoot>
          <Header />
          {children}
          <Footer />
          <MobileBar />
        </MotionRoot>
      </body>
    </html>
  );
}
