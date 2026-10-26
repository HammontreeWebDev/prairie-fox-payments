import { siteConfig } from "./site-data";

export const baseOpenGraph = {
  siteName: siteConfig.name,
  locale: "en_US",
  type: "website",
};

const shareImage = {
  width: 1200,
  height: 630,
  alt: `${siteConfig.name}: ${siteConfig.tagline}`,
};

/**
 * Per-page metadata. A page that defines `openGraph`/`twitter` replaces the
 * root layout's objects instead of merging, which also drops the root
 * `opengraph-image`, so the shared fields and share images are repeated here.
 */
export function pageMetadata({ title, description, path }) {
  const fullTitle = `${title} | ${siteConfig.name}`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      ...baseOpenGraph,
      title: fullTitle,
      description,
      url: path,
      images: [{ url: "/opengraph-image", type: "image/png", ...shareImage }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [{ url: "/twitter-image", ...shareImage }],
    },
  };
}
