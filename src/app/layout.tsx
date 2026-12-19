import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import OrganizationSchema from "@/components/seo/OrganizationSchema";
import WebsiteSchema from "@/components/seo/WebsiteSchema";

const siteUrl = "https://www.handngo.org";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "HAND NGO | Human Action for Need and Development",
    template: "%s | HAND NGO",
  },

  description:
    "HAND (Human Action for Need and Development) supports community development through livelihood skills, education, and sustainable practices such as eco-friendly leaf-plate making.",

  applicationName: "HAND NGO",

  authors: [
    {
      name: "HAND NGO",
      url: siteUrl,
    },
  ],

  creator: "HAND NGO",
  publisher: "HAND NGO",

  category: "Nonprofit Organization",

  alternates: {
    canonical: "/",
  },

  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-video-preview": -1,
      "max-snippet": -1,
    },
  },

  openGraph: {
    title: "HAND NGO | Human Action for Need and Development",
    description:
      "Empowering communities through Climate Change, sustainable livelihoods, education, women empowerment, healthcare, and community development.",

    url: siteUrl,
    siteName: "HAND NGO",
    locale: "en_IN",
    type: "website",

    images: [
      {
      url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "HAND NGO - Human Action for Need and Development",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "HAND NGO",
    description:
      "Empowering communities through Climate Change, education, women empowerment and sustainable development.",

    images: ["/og-image.png"],
  },

  icons: {
    icon: [
      { url: "/favicon.ico" },
      {
        url: "/favicon-96x96.png",
        sizes: "96x96",
        type: "image/png",
      },
    ],
    apple: "/apple-touch-icon.png",
  },

  manifest: "/site.webmanifest",

  verification: {
    google: "HRsMvGzztiJbz2aW1vQEZ7ZM8gE7330w042OtnpA4k4",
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
        <OrganizationSchema />
        <WebsiteSchema />
        {children}
        <Script
          id="google-adsense"
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2251062339725063"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
