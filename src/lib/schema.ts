import {
  BRAND,
  BRAND_LOGO,
  BUSINESS_HOURS,
  GBP,
  HOW_IT_WORKS,
  LOCATION,
  SERVICE_RADIUS_METERS,
  SERVICE_RADIUS_MILES,
  SITE_URL,
  SOCIAL_SHARE_IMAGE,
  SOCIAL_SHARE_IMAGE_HEIGHT,
  SOCIAL_SHARE_IMAGE_WIDTH,
  getGbpMapsHref,
  getSameAsLinks,
} from "@/lib/constants";
import { SERVICES } from "@/data/services";
import { CITIES } from "@/data/cities";
import { KEPT_CITY_SLUGS, KEPT_SERVICE_SLUGS } from "@/data/indexing";
import { SCHEMA_SERVICE_AREAS } from "@/data/homepage-service-areas";
import { hasReviews, AGGREGATE, REVIEWS } from "@/data/reviews";
import { getLocationGeo } from "@/data/locations/geo";
import {
  CURBSIDE_START,
  FULL_SERVICE_START,
  LOAD_TIERS,
} from "@/data/curbside-pricing";
import { PRICING_ITEMS } from "@/data/pricing";

type Crumb = { name: string; href: string };

const BUSINESS_ID = `${SITE_URL}/#business`;
const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const PHONE_E164 = "+18102420429";

function absoluteUrl(path: string) {
  if (path.startsWith("http")) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

function parseMinPrice(startingPrice?: string): number | undefined {
  if (!startingPrice) return undefined;
  const match = startingPrice.match(/\$(\d+)/);
  return match ? Number(match[1]) : undefined;
}

function getGeoCircle() {
  return {
    "@type": "GeoCircle",
    name: `${GBP.name} ${SERVICE_RADIUS_MILES}-mile junk removal service area`,
    geoMidpoint: {
      "@type": "GeoCoordinates",
      latitude: LOCATION.geo.latitude,
      longitude: LOCATION.geo.longitude,
    },
    geoRadius: String(SERVICE_RADIUS_METERS),
  };
}

const KEPT_CITIES = CITIES.filter((city) =>
  (KEPT_CITY_SLUGS as readonly string[]).includes(city.slug),
);

const KEPT_CITY_NAMES = KEPT_CITIES.map((city) => city.name);

const KEPT_SERVICE_CATALOG = SERVICES.filter((service) =>
  (KEPT_SERVICE_SLUGS as readonly string[]).includes(service.slug),
);

function getAreaServed() {
  const fromCities = KEPT_CITIES.map((city) => ({
    "@type": city.isCounty ? "AdministrativeArea" : "City",
    name: city.name,
    containedInPlace: {
      "@type": "AdministrativeArea",
      name: city.county,
    },
  }));

  const extraNames = SCHEMA_SERVICE_AREAS.filter(
    (name) => !KEPT_CITIES.some((city) => city.name === name),
  );

  const extras = extraNames.map((name) => ({
    "@type": /township|county|area/i.test(name)
      ? "AdministrativeArea"
      : "City",
    name,
  }));

  return [getGeoCircle(), ...fromCities, ...extras];
}

function openingHoursSpecification() {
  return BUSINESS_HOURS.filter(
    (row): row is typeof row & { opens: string; closes: string } =>
      Boolean(row.opens && row.closes),
  ).map((row) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: `https://schema.org/${row.day}`,
    opens: row.opens,
    closes: row.closes,
  }));
}

export function getOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: BRAND.name,
    legalName: BRAND.name,
    url: SITE_URL,
    telephone: PHONE_E164,
    email: BRAND.email,
    slogan: BRAND.tagline,
    logo: {
      "@type": "ImageObject",
      "@id": `${SITE_URL}/#logo`,
      url: absoluteUrl(BRAND_LOGO),
      contentUrl: absoluteUrl(BRAND_LOGO),
    },
    image: absoluteUrl(SOCIAL_SHARE_IMAGE),
    sameAs: getSameAsLinks(),
    contactPoint: {
      "@type": "ContactPoint",
      telephone: PHONE_E164,
      contactType: "customer service",
      areaServed: "US-MI",
      availableLanguage: ["English"],
    },
    foundingLocation: {
      "@type": "Place",
      name: LOCATION.displayLine,
    },
  };
}

export function getWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: BRAND.name,
    url: SITE_URL,
    description:
      "Veteran-owned junk removal in Port Huron and the Blue Water Area. Curbside pickup from $99 and full-service from $129.",
    publisher: { "@id": ORGANIZATION_ID },
    inLanguage: "en-US",
  };
}

export function getLocalBusinessSchema() {
  const sameAs = getSameAsLinks();

  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
    "@id": BUSINESS_ID,
    name: GBP.name,
    alternateName: ["Junk Command Junk Removal", "Junk Command Port Huron"],
    additionalType: "https://schema.org/WasteManagement",
    description:
      "Fast, professional junk removal in Port Huron, Marysville, Fort Gratiot, and throughout St. Clair County and the Blue Water Area. Serving Port Huron, Fort Gratiot Township, Marysville, Kimball Township, St. Clair, Marine City, Algonac, Smiths Creek, Memphis, Richmond, New Baltimore, Chesterfield, New Haven, Armada, Lenox Township, Utica, Shelby Township, Romeo, Clinton Township, Rochester Hills, Imlay City, Lapeer, Burton, Grand Blanc, Lexington, and Port Sanilac. Curbside pickup from $99; full-service from $129.",
    url: SITE_URL,
    telephone: PHONE_E164,
    email: BRAND.email,
    image: [
      absoluteUrl(SOCIAL_SHARE_IMAGE),
      absoluteUrl("/images/dan-gage-luna.webp"),
      absoluteUrl(BRAND_LOGO),
    ],
    logo: { "@id": `${SITE_URL}/#logo` },
    priceRange: "$$",
    currenciesAccepted: "USD",
    paymentAccepted: "Cash, Credit Card, Debit Card",
    slogan: BRAND.tagline,
    sameAs,
    hasMap: getGbpMapsHref(),
    parentOrganization: { "@id": ORGANIZATION_ID },
    areaServed: getAreaServed(),
    contactPoint: {
      "@type": "ContactPoint",
      telephone: PHONE_E164,
      contactType: "customer service",
      areaServed: "US-MI",
      availableLanguage: ["English"],
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: LOCATION.locality,
      addressRegion: LOCATION.region,
      postalCode: LOCATION.postalCode,
      addressCountry: LOCATION.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: LOCATION.geo.latitude,
      longitude: LOCATION.geo.longitude,
    },
    openingHoursSpecification: openingHoursSpecification(),
    knowsAbout: [
      "Junk removal",
      "Furniture removal",
      "Appliance removal",
      "Garage cleanouts",
      "Estate cleanouts",
      "Senior downsizing",
      "Storage unit cleanouts",
      "Curbside junk pickup",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Junk Command Starting Prices",
      itemListElement: [
        {
          "@type": "Offer",
          name: "Curbside Command",
          description:
            "Qualifying items placed outside for pickup. Confirmed price from photos.",
          url: SITE_URL,
          priceCurrency: "USD",
          price: String(CURBSIDE_START),
          priceSpecification: {
            "@type": "PriceSpecification",
            priceCurrency: "USD",
            minPrice: CURBSIDE_START,
          },
          availability: "https://schema.org/InStock",
        },
        {
          "@type": "Offer",
          name: "Full-Service Command",
          description:
            "We carry items out of your home or property. Confirmed price before loading.",
          url: SITE_URL,
          priceCurrency: "USD",
          price: String(FULL_SERVICE_START),
          priceSpecification: {
            "@type": "PriceSpecification",
            priceCurrency: "USD",
            minPrice: FULL_SERVICE_START,
          },
          availability: "https://schema.org/InStock",
        },
      ],
    },
    ...(hasReviews()
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: String(AGGREGATE.rating),
            reviewCount: String(AGGREGATE.count),
            bestRating: "5",
            worstRating: "1",
          },
        }
      : {}),
  };
}

export function getServiceCatalogSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}/#junk-removal-service`,
    name: "Junk Removal",
    serviceType: "Junk Removal",
    description:
      "Full-service and curbside junk removal for homes and light commercial properties across Port Huron and the Blue Water Area.",
    url: SITE_URL,
    provider: { "@id": BUSINESS_ID },
    areaServed: KEPT_CITY_NAMES.map((name) => ({
      "@type": "AdministrativeArea",
      name,
    })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      "@id": `${SITE_URL}/#catalog`,
      name: "Junk Removal Services",
      itemListElement: KEPT_SERVICE_CATALOG.map((service) => {
        const minPrice = parseMinPrice(service.startingPrice);
        return {
          "@type": "Offer",
          url: absoluteUrl(`/${service.slug}`),
          itemOffered: {
            "@type": "Service",
            "@id": `${SITE_URL}/${service.slug}#service`,
            name: service.title,
            description: service.description,
            url: absoluteUrl(`/${service.slug}`),
            image: absoluteUrl(service.image),
          },
          ...(minPrice
            ? {
                priceCurrency: "USD",
                priceSpecification: {
                  "@type": "PriceSpecification",
                  priceCurrency: "USD",
                  minPrice,
                },
              }
            : {}),
        };
      }),
    },
  };
}

export function getFaqSchema(
  faqs: { question: string; answer: string }[],
  options?: { id?: string },
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    ...(options?.id ? { "@id": options.id } : {}),
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function getBreadcrumbSchema(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: crumb.href.startsWith("http")
        ? crumb.href
        : `${SITE_URL}${crumb.href === "/" ? "" : crumb.href}`,
    })),
  };
}

function placeInCounty(type: "City" | "AdministrativeArea", name: string, county: string) {
  return {
    "@type": type,
    name,
    containedInPlace: {
      "@type": "AdministrativeArea",
      name: county,
    },
  };
}

/** Towns for the hot tub service entity. Other services keep the shared city list. */
function hotTubAreaServed() {
  return [
    placeInCounty("City", "Port Huron", "St. Clair County"),
    placeInCounty("City", "Marysville", "St. Clair County"),
    placeInCounty("AdministrativeArea", "Fort Gratiot", "St. Clair County"),
    placeInCounty("City", "St. Clair", "St. Clair County"),
    placeInCounty("City", "Marine City", "St. Clair County"),
    placeInCounty("AdministrativeArea", "Smiths Creek", "St. Clair County"),
    placeInCounty("AdministrativeArea", "Kimball Township", "St. Clair County"),
    placeInCounty("City", "Algonac", "St. Clair County"),
    { "@type": "AdministrativeArea", name: "St. Clair County" },
    placeInCounty("AdministrativeArea", "Clinton Township", "Macomb County"),
    placeInCounty("City", "Romeo", "Macomb County"),
    placeInCounty("City", "Imlay City", "Lapeer County"),
    placeInCounty("City", "Lapeer", "Lapeer County"),
    placeInCounty("City", "Burton", "Genesee County"),
    placeInCounty("City", "Grand Blanc", "Genesee County"),
    placeInCounty("City", "Lexington", "Sanilac County"),
    placeInCounty("City", "Port Sanilac", "Sanilac County"),
    placeInCounty("City", "Memphis", "Macomb County"),
    placeInCounty("City", "Richmond", "Macomb County"),
    placeInCounty("City", "New Baltimore", "Macomb County"),
    placeInCounty("AdministrativeArea", "Chesterfield Township", "Macomb County"),
    placeInCounty("City", "New Haven", "Macomb County"),
    placeInCounty("AdministrativeArea", "Armada", "Macomb County"),
    placeInCounty("AdministrativeArea", "Lenox Township", "Macomb County"),
    placeInCounty("City", "Utica", "Macomb County"),
    placeInCounty("AdministrativeArea", "Shelby Township", "Macomb County"),
    placeInCounty("City", "Rochester Hills", "Oakland County"),
  ];
}

export function getServicePageSchema(service: (typeof SERVICES)[number]) {
  const minPrice = parseMinPrice(service.startingPrice);

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}/${service.slug}#service`,
    name: service.title,
    serviceType: service.title,
    description: service.description,
    url: `${SITE_URL}/${service.slug}`,
    image: absoluteUrl(service.image),
    provider: { "@id": BUSINESS_ID },
    areaServed:
      service.slug === "hot-tub-removal"
        ? hotTubAreaServed()
        : KEPT_CITY_NAMES.map((name) => ({
            "@type": "AdministrativeArea",
            name,
          })),
    ...(minPrice
      ? {
          offers: {
            "@type": "Offer",
            url: `${SITE_URL}/${service.slug}`,
            priceCurrency: "USD",
            availability: "https://schema.org/InStock",
            priceSpecification: {
              "@type": "PriceSpecification",
              priceCurrency: "USD",
              minPrice,
            },
            description: `Starting at $${minPrice}`,
          },
        }
      : {}),
  };
}

/** Schema for SEO landing pages (delivery, partners) outside the primary SERVICES catalog */
export function getLandingServiceSchema(input: {
  name: string;
  serviceType: string;
  description: string;
  path: string;
  image: string;
  areaNames?: string[];
}) {
  const url = absoluteUrl(input.path);
  const areas = input.areaNames?.length
    ? input.areaNames
    : KEPT_CITY_NAMES;

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: input.name,
    serviceType: input.serviceType,
    description: input.description,
    url,
    image: absoluteUrl(input.image),
    provider: { "@id": BUSINESS_ID },
    areaServed: areas.map((name) => ({
      "@type": "AdministrativeArea",
      name,
    })),
  };
}

export function getCityPageSchema(city: (typeof CITIES)[number]) {
  const geo = getLocationGeo(city.slug);
  const searchName = geo?.searchName ?? city.name;
  const aliasNames = (geo?.aliases ?? []).filter((name) => name !== city.name);
  const place = {
    "@type": city.isCounty ? "AdministrativeArea" : "City",
    name: searchName,
    ...(aliasNames.length ? { alternateName: aliasNames } : {}),
    containedInPlace: {
      "@type": "AdministrativeArea",
      name: city.county,
    },
    ...(geo
      ? {
          geo: {
            "@type": "GeoCoordinates",
            latitude: geo.latitude,
            longitude: geo.longitude,
          },
        }
      : {}),
  };

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}/service-areas/${city.slug}#service`,
    name: `Junk Removal in ${searchName}`,
    serviceType: "Junk Removal",
    description: city.intro,
    url: `${SITE_URL}/service-areas/${city.slug}`,
    image: absoluteUrl(city.image),
    provider: { "@id": BUSINESS_ID },
    areaServed: [
      place,
      ...aliasNames
        .filter((name) => name !== searchName)
        .map((name) => ({
          "@type": /township|county|area/i.test(name)
            ? "AdministrativeArea"
            : "City",
          name,
        })),
    ],
    offers: {
      "@type": "Offer",
      url: `${SITE_URL}/service-areas/${city.slug}`,
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      priceSpecification: {
        "@type": "PriceSpecification",
        priceCurrency: "USD",
        minPrice: CURBSIDE_START,
      },
      description: `Curbside junk pickup near ${searchName} from $${CURBSIDE_START}; full-service from $${FULL_SERVICE_START}.`,
    },
  };
}

export function getHowToSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "@id": `${SITE_URL}/#how-it-works`,
    name: "How Junk Command Works",
    description:
      "Request a quote, get upfront pricing, and let our local Port Huron crew handle the heavy lifting.",
    totalTime: "PT2H",
    step: HOW_IT_WORKS.map((item) => ({
      "@type": "HowToStep",
      position: item.step,
      name: item.title,
      text: item.description,
      url: `${SITE_URL}/#how-it-works`,
    })),
  };
}

export function getPricingOfferCatalogSchema() {
  const itemOffers = PRICING_ITEMS.filter((item) => !item.isCtaCard).map(
    (item) => ({
      "@type": "Offer",
      name: `${item.name} removal`,
      url: SITE_URL,
      priceCurrency: "USD",
      price: String(item.startingPrice),
      priceSpecification: {
        "@type": "PriceSpecification",
        priceCurrency: "USD",
        minPrice: item.startingPrice,
      },
      availability: "https://schema.org/InStock",
      description: `Starting at $${item.startingPrice} for ${item.name.toLowerCase()} removal.`,
    }),
  );

  const loadOffers = LOAD_TIERS.map((tier) => ({
    "@type": "Offer",
    name: `${tier.name} (${tier.fillPercent}% load)`,
    url: SITE_URL,
    priceCurrency: "USD",
    price: String(tier.price),
    availability: "https://schema.org/InStock",
    description: `About ${tier.cubicYards} cubic yards of ordinary household junk.`,
  }));

  return {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    "@id": `${SITE_URL}/#pricing-catalog`,
    name: "Junk Command Pricing",
    url: SITE_URL,
    itemListElement: [
      {
        "@type": "Offer",
        name: "Curbside Command",
        priceCurrency: "USD",
        price: String(CURBSIDE_START),
        priceSpecification: {
          "@type": "PriceSpecification",
          priceCurrency: "USD",
          minPrice: CURBSIDE_START,
        },
        availability: "https://schema.org/InStock",
        url: SITE_URL,
      },
      {
        "@type": "Offer",
        name: "Full-Service Command",
        priceCurrency: "USD",
        price: String(FULL_SERVICE_START),
        priceSpecification: {
          "@type": "PriceSpecification",
          priceCurrency: "USD",
          minPrice: FULL_SERVICE_START,
        },
        availability: "https://schema.org/InStock",
        url: SITE_URL,
      },
      ...itemOffers,
      ...loadOffers,
    ],
  };
}

export function getReviewSchema() {
  if (!hasReviews()) return null;

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#reviews`,
    name: BRAND.name,
    url: SITE_URL,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: String(AGGREGATE.rating),
      reviewCount: String(AGGREGATE.count),
      bestRating: "5",
      worstRating: "1",
    },
    review: REVIEWS.slice(0, 10).map((review) => ({
      "@type": "Review",
      reviewBody: review.quote,
      author: {
        "@type": "Person",
        name: review.name,
      },
      reviewRating: {
        "@type": "Rating",
        ratingValue: String(review.rating),
        bestRating: "5",
      },
    })),
  };
}

export function getArticleSchema(input: {
  title: string;
  description: string;
  path: string;
  image: string;
  datePublished: string;
  dateModified?: string;
  authorName: string;
}) {
  const url = absoluteUrl(input.path);
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: input.title,
    description: input.description,
    image: {
      "@type": "ImageObject",
      url: absoluteUrl(input.image),
      width: SOCIAL_SHARE_IMAGE_WIDTH,
      height: SOCIAL_SHARE_IMAGE_HEIGHT,
    },
    datePublished: input.datePublished,
    dateModified: input.dateModified ?? input.datePublished,
    author: {
      "@type": "Person",
      name: input.authorName,
    },
    publisher: { "@id": ORGANIZATION_ID },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    isPartOf: { "@id": WEBSITE_ID },
    inLanguage: "en-US",
  };
}

export function getPersonSchema(input: {
  name: string;
  jobTitle: string;
  description: string;
  image: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: input.name,
    jobTitle: input.jobTitle,
    description: input.description,
    image: absoluteUrl(input.image),
    worksFor: { "@id": ORGANIZATION_ID },
  };
}

/** @deprecated Prefer getServiceCatalogSchema */
export function getServiceSchema() {
  return getServiceCatalogSchema();
}
