import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { site } from "@/lib/site";
import { GADS_ID } from "@/lib/gtag";

const archivo = localFont({
  src: "./fonts/Archivo.woff2",
  variable: "--font-archivo-face",
  weight: "100 900",
  display: "swap",
});

const cinzel = localFont({
  src: "./fonts/Cinzel.woff2",
  variable: "--font-cinzel-face",
  weight: "400 900",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "certiFLAME | Tested & Certified Fire Doors South Africa",
    template: "%s | certiFLAME",
  },
  description:
    "Certified fire doors for South Africa: tested to SANS 1253, or FD30 to BS 476-22 and BS EN 1634-1, supplied as complete labelled door-and-frame sets, every door traceable to its test report.",
  openGraph: {
    siteName: "certiFLAME by Panel & Pane Joinery",
    locale: "en_ZA",
    type: "website",
    images: ["/certiflame-logo-dark.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-ZA" className={`${archivo.variable} ${cinzel.variable} antialiased`}>
      <body className="flex min-h-screen flex-col font-sans">
        {GADS_ID && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GADS_ID}`} strategy="afterInteractive" />
            <Script id="gtag-init" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GADS_ID}');`}
            </Script>
          </>
        )}
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
