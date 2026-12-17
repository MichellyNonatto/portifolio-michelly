import type { Metadata } from "next";
import { Geist_Mono, Inter, Space_Grotesk } from "next/font/google";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { getDictionary } from "@/i18n";
import { siteConfig } from "@/config/site";
import "./globals.css";

export const instant = false;

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const { dictionary } = await getDictionary();

  return {
    metadataBase: new URL(siteConfig.siteUrl),
    title: dictionary.seo.title,
    description: dictionary.seo.description,
    keywords: [...dictionary.seo.keywords],
    alternates: {
      canonical: "/",
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
      },
    },
    openGraph: {
      type: "website",
      url: "/",
      title: dictionary.seo.title,
      description: dictionary.seo.description,
      siteName: dictionary.header.brand.name,
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { locale, dictionary } = await getDictionary();
  const personStructuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: dictionary.header.brand.name,
    alternateName: dictionary.seo.personAlternateNames,
    jobTitle: dictionary.seo.jobTitle,
    url: siteConfig.siteUrl,
  };

  return (
    <html
      lang={locale}
      className={`${inter.variable} ${spaceGrotesk.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-surface font-sans text-on-surface">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personStructuredData).replace(/</g, "\\u003c"),
          }}
        />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
