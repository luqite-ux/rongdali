import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { company } from "@/lib/site-data";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://www.rongdalimachinery.com"),
  title: {
    default: "Rongdali | Environmental Equipment & Industrial Heating",
    template: "%s | Rongdali"
  },
  description:
    "Jiangsu Rongdali Machinery manufactures RDL drying equipment, powder separators, dust collection equipment, and industrial electric heating products for custom B2B projects.",
  icons: {
    icon: "/favicon.png",
    apple: "/favicon.png"
  },
  openGraph: {
    title: "Rongdali Environmental Equipment & Industrial Heating",
    description:
      "Bright, capable manufacturing for dryers, separators, dust collection systems, and custom industrial heating equipment.",
    images: ["/assets/factory-aerial.jpg"]
  }
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.rongdalimachinery.com";
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: company.name,
    alternateName: company.brand,
    url: siteUrl,
    logo: `${siteUrl}/assets/logo.png`,
    address: {
      "@type": "PostalAddress",
      streetAddress: "No. 11 Zefu South Road, Qinnan Industrial Park",
      addressLocality: "Yancheng",
      addressRegion: "Jiangsu",
      addressCountry: "CN"
    },
    contactPoint: company.phones.map((phone) => ({
      "@type": "ContactPoint",
      telephone: phone,
      contactType: "sales"
    }))
  };

  return (
    <html lang="en">
      <body className="min-h-screen font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        {process.env.NODE_ENV === 'production' && process.env.NEXT_PUBLIC_TENANT_ID && (
          <script
            async
            src={`https://admin.globle-trade.com/api/public/analytics.js?tenantId=${encodeURIComponent(process.env.NEXT_PUBLIC_TENANT_ID)}`}
          />
        )}
      </body>
    </html>
  );
}
