import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { siteDescription, siteName, siteUrl } from "../components/Seo/site";
import FloatingContact from "../components/FloatingContact/FloatingContact";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const homeTitle = "Dandeli Live — Resorts, Stays and Adventures in Dandeli, Karnataka";
const homeImage = { url: "/assets/og/home.jpg", width: 1200, height: 630, alt: "The river and forests of Dandeli" };

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: homeTitle, template: `%s | ${siteName}` },
  description: siteDescription,
  applicationName: siteName,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName,
    title: homeTitle,
    description: siteDescription,
    url: "/",
    images: [homeImage],
  },
  twitter: { card: "summary_large_image", title: homeTitle, description: siteDescription, images: [homeImage] },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <FloatingContact />
      </body>
    </html>
  );
}
