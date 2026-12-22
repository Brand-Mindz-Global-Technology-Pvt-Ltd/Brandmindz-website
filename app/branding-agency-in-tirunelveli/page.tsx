import type { Metadata } from "next";
import { TirunelveliServicePage } from "@/components/landing/TirunelveliServicePage";
import { getTirunelveliServiceContent, tirunelveliServicePages } from "@/lib/tirunelveli-service-pages";
import { generateBreadcrumbSchema } from "@/lib/seo";

const service = tirunelveliServicePages.branding;
const canonicalUrl = `https://www.brandmindz.com/${service.slug}`;

export const metadata: Metadata = {
  title: { absolute: "Branding Agency in Tirunelveli | Brand Mindz Global" },
  description: "Looking for a branding agency in Tirunelveli? Brand Mindz offers logo design, brand strategy, packaging and rebranding. Book a free consultation today.",
  alternates: { canonical: canonicalUrl },
};

export default async function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "https://www.brandmindz.com" },
    { name: service.label, url: canonicalUrl },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />
      <TirunelveliServicePage
        heroTitle={service.heroTitle}
        heroSuffix={service.heroSuffix}
        heroHeading={{ black: "We Create Brands ", grey: "That Stand Out, Connect ", yellow: "and Last." }}
        heroDescription="From brand identity to strategic positioning, we help businesses build distinctive brands that capture attention, earn trust and stay unforgettable."
        content={await getTirunelveliServiceContent("branding")}
      />
    </>
  );
}
