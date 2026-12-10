import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCityBySlug } from "@/data/cities";
import { KEPT_CITY_SLUGS } from "@/data/indexing";
import { getLocationBySlug } from "@/data/locations";
import { buildPageMetadata } from "@/lib/seo";
import {
  getBreadcrumbSchema,
  getCityPageSchema,
  getFaqSchema,
} from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { SiteShell } from "@/components/layout/SiteShell";
import { CityPageContent } from "@/components/pages/CityPageContent";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return KEPT_CITY_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const city = getCityBySlug(slug);
  if (!city) return {};
  return buildPageMetadata({
    title: city.metaTitle,
    description: city.metaDescription,
    path: `/service-areas/${city.slug}`,
    image: city.image,
    imageAlt: city.imageAlt,
  });
}

export const revalidate = 86400;

export default async function CityPage({ params }: Props) {
  const { slug } = await params;
  const city = getCityBySlug(slug);
  if (!city) notFound();

  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Service Areas", href: "/service-areas" },
    { name: city.name, href: `/service-areas/${city.slug}` },
  ];

  return (
    <SiteShell>
      <JsonLd
        data={[
          getCityPageSchema(city),
          getFaqSchema(city.faqs, {
            id: `https://www.getjunkcommand.com/service-areas/${city.slug}#faq`,
          }),
          getBreadcrumbSchema(crumbs),
        ]}
      />
      <CityPageContent location={getLocationBySlug(slug) ?? city} />
    </SiteShell>
  );
}
