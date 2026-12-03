import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getServiceBySlug } from "@/data/services";
import { KEPT_SERVICE_SLUGS } from "@/data/indexing";
import { buildPageMetadata } from "@/lib/seo";
import {
  getBreadcrumbSchema,
  getFaqSchema,
  getServicePageSchema,
} from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { SiteShell } from "@/components/layout/SiteShell";
import { ServicePageContent } from "@/components/pages/ServicePageContent";
import { HotTubPageContent } from "@/components/pages/HotTubPageContent";
import { HOT_TUB_OG_IMAGE } from "@/data/hot-tub-page";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return KEPT_SERVICE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return buildPageMetadata({
    title: service.metaTitle,
    description: service.metaDescription,
    path: `/${service.slug}`,
    image: service.slug === "hot-tub-removal" ? HOT_TUB_OG_IMAGE : service.image,
    imageAlt: service.imageAlt,
  });
}

export const revalidate = 86400;

export default async function ServiceSlugPage({ params }: Props) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const crumbs = [
    { name: "Home", href: "/" },
    { name: service.title, href: `/${service.slug}` },
  ];

  return (
    <SiteShell>
      <JsonLd
        data={[
          getServicePageSchema(service),
          getFaqSchema(service.faqs, {
            id: `https://www.getjunkcommand.com/${service.slug}#faq`,
          }),
          getBreadcrumbSchema(crumbs),
        ]}
      />
      {service.slug === "hot-tub-removal" ? (
        <HotTubPageContent service={service} />
      ) : (
        <ServicePageContent service={service} />
      )}
    </SiteShell>
  );
}
