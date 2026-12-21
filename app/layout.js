import { Fraunces, DM_Sans, Source_Sans_3, Libre_Baskerville, Caveat } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MotionProvider from "@/components/MotionProvider";
import { siteConfig } from "@/lib/site-data";
import { baseOpenGraph } from "@/lib/seo";

const fraunces = Fraunces({ variable: "--font-fraunces", subsets: ["latin"] });

const dmSans = DM_Sans({ variable: "--font-dm-sans", subsets: ["latin"] });

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
});

// Logo wordmark only, always bold.
const libreBaskerville = Libre_Baskerville({
  variable: "--font-libre-baskerville",
  subsets: ["latin"],
  weight: "700",
});

const caveat = Caveat({ variable: "--font-caveat", subsets: ["latin"] });

const defaultTitle = `${siteConfig.name} | ${siteConfig.tagline}`;

export const metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: defaultTitle,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "merchant services Fort Worth",
    "credit card processing Fort Worth",
    "payment processing Fort Worth",
    "POS systems Fort Worth",
    "firearms payment processing",
    "FFL merchant services",
    "firearms POS",
    "electronic 4473",
    "electronic bound book",
    "restaurant POS",
    "payment processing for service businesses",
    "cash discount dual pricing",
    "compliant surcharge",
    "business working capital",
    "merchant cash advance",
    "SBA loans",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    ...baseOpenGraph,
    title: defaultTitle,
    description: siteConfig.description,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: siteConfig.description,
  },
  formatDetection: { telephone: true },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "FinancialService",
  name: siteConfig.name,
  url: siteConfig.url,
  logo: `${siteConfig.url}/brand/logo-transparent.png`,
  image: `${siteConfig.url}/brand/logo-transparent.png`,
  description: siteConfig.description,
  slogan: siteConfig.tagline,
  telephone: "+1-817-502-2573",
  email: siteConfig.email,
  foundingDate: siteConfig.foundingYear,
  founder: {
    "@type": "Person",
    name: siteConfig.founder,
    jobTitle: "Owner & Founder",
    memberOf: {
      "@type": "Organization",
      name: `${siteConfig.membership.name} (${siteConfig.membership.chapter})`,
    },
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: siteConfig.city,
    addressRegion: siteConfig.region,
    addressCountry: "US",
  },
  areaServed: { "@type": "Country", name: "United States" },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${dmSans.variable} ${sourceSans.variable} ${libreBaskerville.variable} ${caveat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-body">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-fox-green focus:px-5 focus:py-3 focus:font-sans focus:text-sm focus:font-bold focus:text-cream"
        >
          Skip to content
        </a>
        <MotionProvider>
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
