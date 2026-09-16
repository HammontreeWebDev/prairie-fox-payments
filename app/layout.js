import { Fraunces, DM_Sans, Source_Sans_3, Libre_Baskerville, Caveat } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { siteConfig } from "@/lib/site-data";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const libreBaskerville = Libre_Baskerville({
  variable: "--font-libre-baskerville",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata = {
  title: {
    default: `${siteConfig.name} | ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description:
    "Prairie Fox helps business owners find better ways to take payments, improve technology, reduce unnecessary costs, and get the support they should have had all along. Payment processing, POS, and money-side business solutions in Fort Worth, Texas and nationwide.",
  keywords: [
    "merchant services Fort Worth",
    "credit card processing Fort Worth",
    "payment processing Fort Worth",
    "POS systems Fort Worth",
    "payment processing for small business",
    "dual pricing",
    "credit card surcharge programs",
    "business working capital",
  ],
  openGraph: {
    title: siteConfig.name,
    description: siteConfig.tagline,
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${dmSans.variable} ${sourceSans.variable} ${libreBaskerville.variable} ${caveat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-body">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
