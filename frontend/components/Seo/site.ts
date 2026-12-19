// Site-wide details used for search engines and link previews.
import type { Metadata } from "next";
import { contact } from "../Availability/contact";
import { formatPrice, stays, type Stay } from "../Stays/stayData";
import { resortHeroes } from "../ResortHero/ResortHero";

// The live address of the site. Set NEXT_PUBLIC_SITE_URL (for example https://www.example.com)
// on the hosting provider; Vercel's own production address is used if it is not set.
const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? (vercelUrl ? `https://${vercelUrl}` : "http://localhost:3000")
).replace(/\/+$/, "");

export const siteName = "Dandeli Live";

export const siteDescription =
  "Stays and adventures in Dandeli, Karnataka: budget, premium, luxury and riverside jungle resorts, with white-water rafting, jungle safaris and more. Enquire on WhatsApp.";

const lowestPrice = Math.min(...stays.map((stay) => stay.minPrice));
const highestPrice = Math.max(...stays.map((stay) => stay.maxPrice));

const address = {
  "@type": "PostalAddress",
  addressLocality: "Dandeli",
  addressRegion: "Karnataka",
  addressCountry: "IN",
};

// Structured data (JSON-LD) for the business, shown on the homepage.
export const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  "@id": `${siteUrl}/#business`,
  name: siteName,
  description: siteDescription,
  url: `${siteUrl}/`,
  logo: `${siteUrl}/apple-icon.png`,
  image: `${siteUrl}/assets/og/home.jpg`,
  telephone: contact.phone,
  address,
  priceRange: `${formatPrice(lowestPrice)} – ${formatPrice(highestPrice)}`,
  currenciesAccepted: "INR",
  makesOffer: stays.map((stay) => ({
    "@type": "Offer",
    url: `${siteUrl}${stay.href}`,
    name: stay.name,
    description: stay.description,
    priceSpecification: {
      "@type": "PriceSpecification",
      priceCurrency: "INR",
      minPrice: stay.minPrice,
      maxPrice: stay.maxPrice,
    },
  })),
};

const stayDescription = (stay: Stay) =>
  `${stay.name} in Dandeli, Karnataka: ${resortHeroes[stay.slug].tagline.join(" ")} Prices from ${formatPrice(
    stay.minPrice,
  )} to ${formatPrice(stay.maxPrice)}. Rooms for couples, families and groups, food and activities. Enquire on WhatsApp.`;

// Structured data for one stay page: the stay itself and its place in the site.
export const stayJsonLd = (stay: Stay) => [
  {
    "@context": "https://schema.org",
    "@type": "Accommodation",
    name: `${stay.name} – ${siteName}`,
    description: stayDescription(stay),
    url: `${siteUrl}${stay.href}`,
    image: `${siteUrl}/assets/og/${stay.slug}.jpg`,
    address,
    containedInPlace: { "@id": `${siteUrl}/#business` },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
      { "@type": "ListItem", position: 2, name: stay.name, item: `${siteUrl}${stay.href}` },
    ],
  },
];

// Page title, description, address and link preview for one stay page.
export const stayMetadata = (stay: Stay): Metadata => {
  const title = `${stay.name} in Dandeli`;
  const description = stayDescription(stay);
  const image = { url: `/assets/og/${stay.slug}.jpg`, width: 1200, height: 630, alt: stay.alt };
  return {
    title,
    description,
    alternates: { canonical: stay.href },
    openGraph: { title, description, url: stay.href, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
};

// Renders structured data safely inside a <script> tag.
export const jsonLdHtml = (data: unknown) => ({
  __html: JSON.stringify(data).replace(/</g, "\\u003c"),
});
