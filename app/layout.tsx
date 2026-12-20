import type { Metadata } from "next";
import { Geist, Geist_Mono, Outfit } from "next/font/google";
import {
  DEFAULT_OG_IMAGE,
  PERSON_ID,
  SITE_NAME,
  SITE_URL,
  WEBSITE_ID,
} from "@/utils/seo";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Bolu Ajibola — Researcher, Creative & R&D Professional",
    template: "%s | Bolu Ajibola",
  },
  description:
    "Bolu Ajibola researches governance, democracy, social movements, public policy and development, from Nigeria and the Global South to applied policy research in the UK.",
  keywords: [
    "Bolu Ajibola",
    "Boluwatife Ajibola",
    "researcher",
    "research impact",
    "RICA Platform",
    "RICA Ideas Forum",
    "RICA Notebook",
    "creative practitioner",
    "MC BSharp",
    "governance",
    "democracy",
    "social movements",
    "public engagement",
    "spoken word",
    "research development",
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: "Bolu Ajibola — Researcher, Creative & R&D Professional",
    description:
      "Research on governance, democracy, social movements, public policy and development, from Nigeria and the Global South to applied policy research in the UK.",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bolu Ajibola — Researcher, Creative & R&D Professional",
    description:
      "Research on governance, democracy, social movements, public policy and development, from Nigeria and the Global South to applied policy research in the UK.",
    images: [DEFAULT_OG_IMAGE.url],
  },
  alternates: {
    canonical: "/",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: "Bolu Ajibola",
      alternateName: ["Boluwatife Ajibola", "MC BSharp"],
      url: SITE_URL,
      image: `${SITE_URL}/heroImage.jpg`,
      email: "mailto:hello@boluajibola.com",
      jobTitle: "Researcher, Creative Practitioner & R&D Professional",
      description:
        "Research on governance, democracy, social movements, public policy and development, from Nigeria and the Global South to applied policy research in the UK.",
      affiliation: {
        "@type": "Organization",
        name: "University of York",
      },
      alumniOf: [
        {
          "@type": "CollegeOrUniversity",
          name: "University of York",
        },
        {
          "@type": "CollegeOrUniversity",
          name: "London School of Economics and Political Science",
        },
        {
          "@type": "CollegeOrUniversity",
          name: "Obafemi Awolowo University",
        },
      ],
      knowsAbout: [
        "Governance",
        "Democracy",
        "Social Movements",
        "Electoral Politics",
        "Public Policy",
        "International Development",
        "Research Impact",
        "Research and Development",
        "Public Engagement",
        "Spoken Word Poetry",
      ],
      sameAs: ["https://www.linkedin.com/in/boluajibola/"],
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: SITE_URL,
      name: SITE_NAME,
      description:
        "Portfolio, research, publications, creative practice, and The RICA Platform by Bolu Ajibola.",
      inLanguage: "en-GB",
      author: { "@id": PERSON_ID },
      publisher: { "@id": PERSON_ID },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${geistSans.variable} ${geistMono.variable} h-full antialiased bg-[#0C0C0C]`}
    >
      <body className="min-h-full bg-[#0C0C0C] flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
