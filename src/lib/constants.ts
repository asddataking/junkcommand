export const BRAND = {
  name: "Junk Command",
  tagline: "Take Command of Your Clutter.",
  phone: "810-242-0429",
  phoneHref: "tel:8102420429",
  smsHref: "sms:8102420429",
  email: "info@junkcommand.com",
  emailHref: "mailto:info@junkcommand.com",
} as const;

export const SITE_URL = "https://www.getjunkcommand.com";

/** Public HQ locality only — no street address (service-area GBP). */
export const LOCATION = {
  locality: "Port Huron",
  region: "MI",
  regionName: "Michigan",
  postalCode: "48060",
  country: "US",
  displayLine: "Port Huron, MI 48060",
  geo: {
    latitude: 42.9709,
    longitude: -82.4249,
  },
} as const;

/** Approximate drive-time coverage used for GeoCircle schema (Maps local pack). */
export const SERVICE_RADIUS_MILES = 45;
export const SERVICE_RADIUS_METERS = Math.round(SERVICE_RADIUS_MILES * 1609.34);

/**
 * Google Business Profile / Maps listing.
 * Service-area profile: no public street address.
 * Paste `placeId` from GBP (Share listing → Place ID) when available — that
 * unlocks the exact Maps pin and the official “write a review” URL.
 */
export const GBP = {
  name: "Junk Command",
  category: "Junk removal service",
  placeId: "",
  mapsUrl: "https://g.page/r/Cd_5qmJAVgZxEBM",
  reviewUrl: "https://g.page/r/Cd_5qmJAVgZxEBM/review",
} as const;

export const GBP_WEBSITE_UTM = `${SITE_URL}/?utm_source=google&utm_medium=organic&utm_campaign=gbp`;

export const MAPS_SEARCH_QUERY = `${GBP.name} ${LOCATION.displayLine} junk removal`;

export function getGbpMapsHref() {
  if (GBP.placeId) {
    return `https://www.google.com/maps/place/?q=place_id:${GBP.placeId}`;
  }
  if (GBP.mapsUrl) return GBP.mapsUrl;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    MAPS_SEARCH_QUERY,
  )}`;
}

export function getGbpReviewHref() {
  if (GBP.placeId) {
    return `https://search.google.com/local/writereview?placeid=${GBP.placeId}`;
  }
  if (GBP.reviewUrl) return GBP.reviewUrl;
  return getGbpMapsHref();
}

export function getGoogleMapsEmbedSrc(input?: {
  query?: string;
  zoom?: number;
  lat?: number;
  lng?: number;
}) {
  const query = input?.query ?? MAPS_SEARCH_QUERY;
  const zoom = input?.zoom ?? 11;
  const params = new URLSearchParams({
    q: query,
    z: String(zoom),
    output: "embed",
  });
  if (input?.lat != null && input?.lng != null) {
    params.set("ll", `${input.lat},${input.lng}`);
  }
  return `https://maps.google.com/maps?${params.toString()}`;
}

/** Public social profiles (footer + schema sameAs) */
export const SOCIAL_LINKS = [
  {
    label: "YouTube",
    href: "https://www.youtube.com/@JunkCommand",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/getjunkcommand/",
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@junkcommand",
  },
] as const;

export function getSameAsLinks(): string[] {
  const links: string[] = SOCIAL_LINKS.map((link) => link.href);
  const gbpProfile = GBP.mapsUrl || getGbpMapsHref();
  if (gbpProfile && !links.includes(gbpProfile)) {
    links.push(gbpProfile);
  }
  return links;
}

/** Default Open Graph / Twitter / iMessage share image (1200×630) */
export const SOCIAL_SHARE_IMAGE = "/images/og/junk-command-social.jpg";
export const SOCIAL_SHARE_IMAGE_ALT =
  "Junk Command — Take Command of Your Clutter. Veteran-owned junk removal in Port Huron, MI";
export const SOCIAL_SHARE_IMAGE_WIDTH = 1200;
export const SOCIAL_SHARE_IMAGE_HEIGHT = 630;

/** Primary brand mark used in header, schema, and PWA icons */
export const BRAND_LOGO = "/images/junk-command-logo.png";

export const BUSINESS_HOURS = [
  { day: "Monday", hours: "8:00 AM – 6:00 PM", opens: "08:00", closes: "18:00" },
  { day: "Tuesday", hours: "8:00 AM – 6:00 PM", opens: "08:00", closes: "18:00" },
  { day: "Wednesday", hours: "8:00 AM – 6:00 PM", opens: "08:00", closes: "18:00" },
  { day: "Thursday", hours: "8:00 AM – 6:00 PM", opens: "08:00", closes: "18:00" },
  { day: "Friday", hours: "8:00 AM – 6:00 PM", opens: "08:00", closes: "18:00" },
  { day: "Saturday", hours: "8:00 AM – 6:00 PM", opens: "08:00", closes: "18:00" },
  { day: "Sunday", hours: "Closed", opens: null, closes: null },
] as const;

export const HOURS_SUMMARY = "Mon–Sat 8:00 AM – 6:00 PM · Sunday Closed";

/** Primary header nav — matches homepage mockup anchors */
export const NAV_LINKS = [
  { label: "How It Works", href: "/#how-it-works" },
  { label: "About", href: "/about" },
  { label: "Service Areas", href: "/service-areas" },
] as const;

/** Services dropdown in the header and mobile menu. */
export const SERVICES_NAV = {
  label: "Services",
  href: "/#services",
  groups: [
    {
      label: "Junk Removal",
      href: "/#services",
      links: [
        { label: "Furniture Removal", href: "/furniture-removal" },
        { label: "Appliance Removal", href: "/appliance-removal" },
        { label: "Hot Tub Removal", href: "/hot-tub-removal" },
        { label: "Swing Set & Trampoline Disassembly", href: "/swing-set-trampoline-disassembly-removal" },
        { label: "Construction Debris", href: "/construction-debris-removal" },
        { label: "Commercial Junk Removal", href: "/commercial-junk-removal" },
      ],
    },
    {
      label: "Property Cleanouts",
      href: "/property-cleanout",
      links: [
        { label: "Property Cleanouts", href: "/property-cleanout" },
        { label: "Estate Cleanouts", href: "/estate-cleanout" },
        { label: "Senior Downsizing", href: "/senior-transition" },
        { label: "Storage Unit Cleanouts", href: "/storage-unit-cleanout" },
        { label: "Garage Cleanouts", href: "/garage-cleanout" },
      ],
    },
  ],
  links: [
    { label: "Furniture Assembly", href: "/furniture-assembly" },
    { label: "Downsizing & Home Transitions", href: "/downsizing-moving" },
    { label: "Furniture Pickup & Delivery", href: "/furniture-delivery" },
    { label: "What We Take", href: "/what-we-take" },
  ],
} as const;

/** Labor pool landing — header/mobile CTA + footer, not in the 4-item homepage nav */
export const LABOR_POOL = {
  label: "Work With Junk Command",
  href: "/work-with-junk-command",
} as const;

export const FOOTER_LINKS = {
  company: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: LABOR_POOL.label, href: LABOR_POOL.href },
  ],
  services: [
    { label: "Furniture Removal", href: "/furniture-removal" },
    { label: "Appliance Removal", href: "/appliance-removal" },
    { label: "Hot Tub Removal", href: "/hot-tub-removal" },
    { label: "Swing Set & Trampoline Disassembly", href: "/swing-set-trampoline-disassembly-removal" },
    { label: "Property Cleanouts", href: "/property-cleanout" },
    { label: "Estate Cleanouts", href: "/estate-cleanout" },
    { label: "Senior Downsizing", href: "/senior-transition" },
    { label: "Storage Unit Cleanouts", href: "/storage-unit-cleanout" },
    { label: "Garage Cleanouts", href: "/garage-cleanout" },
    { label: "Construction Debris", href: "/construction-debris-removal" },
    { label: "Commercial Junk Removal", href: "/commercial-junk-removal" },
    { label: "Furniture Assembly", href: "/furniture-assembly" },
    { label: "Downsizing & Home Transitions", href: "/downsizing-moving" },
    { label: "Furniture Pickup & Delivery", href: "/furniture-delivery" },
    { label: "What We Take", href: "/what-we-take" },
  ],
  areasHub: { label: "All service areas", href: "/service-areas" },
  areaGroups: [
    {
      heading: "St. Clair County",
      links: [
        { label: "Port Huron", href: "/service-areas/port-huron" },
        { label: "Fort Gratiot", href: "/service-areas/fort-gratiot" },
        { label: "Marysville", href: "/service-areas/marysville" },
        { label: "Kimball Township", href: "/service-areas/kimball-township" },
        { label: "St. Clair", href: "/service-areas/st-clair" },
        { label: "Marine City", href: "/service-areas/marine-city" },
        { label: "Smiths Creek", href: "/service-areas/smiths-creek" },
        { label: "Algonac", href: "/service-areas/algonac" },
      ],
    },
    {
      heading: "Macomb County",
      links: [
        { label: "Macomb County hub", href: "/service-areas/macomb-county" },
        { label: "New Baltimore", href: "/service-areas/new-baltimore" },
        { label: "Chesterfield", href: "/service-areas/chesterfield" },
        { label: "Richmond", href: "/service-areas/richmond" },
        { label: "Memphis", href: "/service-areas/memphis" },
        { label: "New Haven", href: "/service-areas/new-haven" },
        { label: "Armada", href: "/service-areas/armada" },
        { label: "Lenox & Ray Twp", href: "/service-areas/lenox-township" },
        { label: "Romeo", href: "/service-areas/romeo" },
        { label: "Utica", href: "/service-areas/utica" },
        { label: "Shelby Township", href: "/service-areas/shelby-township" },
        { label: "Clinton Township", href: "/service-areas/clinton-township" },
      ],
    },
    {
      heading: "Lapeer, Oakland, Genesee & Sanilac",
      links: [
        { label: "Imlay City", href: "/service-areas/imlay-city" },
        { label: "Lapeer", href: "/service-areas/lapeer" },
        { label: "Rochester Hills", href: "/service-areas/rochester-hills" },
        { label: "Burton", href: "/service-areas/burton" },
        { label: "Grand Blanc", href: "/service-areas/grand-blanc" },
        { label: "Lexington", href: "/service-areas/lexington" },
        { label: "Port Sanilac", href: "/service-areas/port-sanilac" },
      ],
    },
  ],
  areas: [
    { label: "Port Huron", href: "/service-areas/port-huron" },
    { label: "Fort Gratiot", href: "/service-areas/fort-gratiot" },
    { label: "Marysville", href: "/service-areas/marysville" },
    { label: "Kimball Township", href: "/service-areas/kimball-township" },
    { label: "St. Clair", href: "/service-areas/st-clair" },
    { label: "Marine City", href: "/service-areas/marine-city" },
    { label: "Smiths Creek", href: "/service-areas/smiths-creek" },
    { label: "Algonac", href: "/service-areas/algonac" },
    { label: "Romeo", href: "/service-areas/romeo" },
    { label: "Imlay City", href: "/service-areas/imlay-city" },
    { label: "Lapeer", href: "/service-areas/lapeer" },
    { label: "Clinton Township", href: "/service-areas/clinton-township" },
    { label: "Burton", href: "/service-areas/burton" },
    { label: "Grand Blanc", href: "/service-areas/grand-blanc" },
    { label: "Lexington", href: "/service-areas/lexington" },
    { label: "Port Sanilac", href: "/service-areas/port-sanilac" },
    { label: "Memphis", href: "/service-areas/memphis" },
    { label: "Richmond", href: "/service-areas/richmond" },
    { label: "New Baltimore", href: "/service-areas/new-baltimore" },
    { label: "Chesterfield", href: "/service-areas/chesterfield" },
    { label: "New Haven", href: "/service-areas/new-haven" },
    { label: "Armada", href: "/service-areas/armada" },
    { label: "Lenox & Ray Twp", href: "/service-areas/lenox-township" },
    { label: "Utica", href: "/service-areas/utica" },
    { label: "Shelby Township", href: "/service-areas/shelby-township" },
    { label: "Rochester Hills", href: "/service-areas/rochester-hills" },
    { label: "Macomb County", href: "/service-areas/macomb-county" },
  ],
} as const;

/** Featured services shown on the homepage grid */
export const HOMEPAGE_SERVICE_SLUGS = [
  "garage-cleanout",
  "estate-cleanout",
  "furniture-removal",
  "appliance-removal",
  "hot-tub-removal",
  "construction-debris-removal",
] as const;

export const HOW_IT_WORKS = [
  {
    step: 1,
    title: "Request Quote",
    description: "Fill out our quick form or call/text us.",
  },
  {
    step: 2,
    title: "We Contact You",
    description: "We'll text you back fast with a quote.",
  },
  {
    step: 3,
    title: "We Show Up",
    description: "Our crew arrives on time and gets to work.",
  },
  {
    step: 4,
    title: "Junk Gone",
    description: "You relax while we take care of the rest.",
  },
] as const;

export const JUNK_TYPES = [
  "Furniture",
  "Appliances",
  "Garage Cleanout",
  "Estate Cleanout",
  "Hot Tub",
  "Construction Debris",
  "Yard Waste",
  "General Junk",
  "Other",
] as const;

export const WHY_CHOOSE = [
  {
    title: "Veteran Owned",
    description: "Mission-focused service from a crew that shows up ready.",
  },
  {
    title: "Locally Operated",
    description: "Port Huron based. We know St. Clair County and the Blue Water Area.",
  },
  {
    title: "Upfront Pricing",
    description: "Clear quotes before we load a single item.",
  },
  {
    title: "Fast Response",
    description: "Quick scheduling and clear arrival windows when you need junk gone.",
  },
] as const;

/** @deprecated Use getFeaturedServices() from services data — kept for homepage compatibility during migration */
export const SERVICES = [
  {
    title: "Garage Cleanouts",
    slug: "garage-cleanout",
    image: "/images/services/garage-cleanout.webp",
    description: "Full garage clearouts — from clutter to clean in one visit.",
  },
  {
    title: "Estate Cleanouts",
    slug: "estate-cleanout",
    image: "/images/services/estate-cleanout.webp",
    description: "Respectful, thorough estate and property cleanouts.",
  },
  {
    title: "Furniture Removal",
    slug: "furniture-removal",
    image: "/images/services/furniture-removal.webp",
    description: "Sofas, mattresses, desks — we haul the heavy stuff.",
  },
  {
    title: "Appliance Removal",
    slug: "appliance-removal",
    image: "/images/services/appliance-removal.webp",
    description: "Fridges, washers, dryers, and more — removed fast.",
  },
  {
    title: "Hot Tub Removal",
    slug: "hot-tub-removal",
    image: "/images/services/hot-tub-removal.webp",
    description: "Broken or unwanted hot tubs hauled away the right way.",
  },
  {
    title: "Construction Debris",
    slug: "construction-debris-removal",
    image: "/images/services/construction-debris-removal.webp",
    description: "Post-renovation debris and job-site cleanup.",
  },
] as const;

/** @deprecated Prefer CITIES from data/cities — kept for schema migration */
export const SERVICE_AREAS = [
  "Port Huron",
  "Marysville",
  "Fort Gratiot",
  "Kimball Township",
  "St. Clair",
  "Marine City",
  "Smiths Creek",
  "Romeo",
  "Imlay City",
  "Lapeer",
] as const;

/** @deprecated Prefer REVIEWS from data/reviews */
export { REVIEWS } from "@/data/reviews";
