/**
 * Indexable URL set and permanent redirects for Google indexing recovery.
 * Keep this as the single source of truth for sitemap, generateStaticParams,
 * footer/nav, and next.config redirects.
 */

export const KEPT_SERVICE_SLUGS = [
  "furniture-removal",
  "appliance-removal",
  "hot-tub-removal",
  "swing-set-trampoline-disassembly-removal",
  "property-cleanout",
  "estate-cleanout",
  "senior-transition",
  "storage-unit-cleanout",
  "construction-debris-removal",
  "garage-cleanout",
] as const;

export const KEPT_CITY_SLUGS = [
  "port-huron",
  "marysville",
  "fort-gratiot",
  "kimball-township",
  "st-clair",
  "marine-city",
  "smiths-creek",
  "romeo",
  "imlay-city",
  "lapeer",
  "clinton-township",
  "burton",
  "grand-blanc",
  "algonac",
  "lexington",
  "port-sanilac",
  "memphis",
  "richmond",
  "new-baltimore",
  "chesterfield",
  "new-haven",
  "armada",
  "lenox-township",
  "macomb-county",
  "utica",
  "shelby-township",
  "rochester-hills",
] as const;

export type KeptPath =
  | "/"
  | "/about"
  | "/work-with-junk-command"
  | "/contact"
  | "/what-we-take"
  | "/commercial-junk-removal"
  | "/furniture-assembly"
  | "/downsizing-moving"
  | "/furniture-delivery"
  | `/${(typeof KEPT_SERVICE_SLUGS)[number]}`
  | "/service-areas"
  | `/service-areas/${(typeof KEPT_CITY_SLUGS)[number]}`;

export const KEPT_PAGES: {
  path: KeptPath;
  label: string;
  group: "home" | "services" | "areas" | "company";
}[] = [
  { path: "/", label: "Home", group: "home" },
  { path: "/furniture-removal", label: "Furniture Removal", group: "services" },
  { path: "/appliance-removal", label: "Appliance Removal", group: "services" },
  { path: "/hot-tub-removal", label: "Hot Tub Removal", group: "services" },
  {
    path: "/swing-set-trampoline-disassembly-removal",
    label: "Swing Set & Trampoline Disassembly",
    group: "services",
  },
  { path: "/property-cleanout", label: "Property Cleanouts", group: "services" },
  { path: "/estate-cleanout", label: "Estate Cleanouts", group: "services" },
  {
    path: "/senior-transition",
    label: "Senior Downsizing",
    group: "services",
  },
  {
    path: "/storage-unit-cleanout",
    label: "Storage Unit Cleanouts",
    group: "services",
  },
  { path: "/garage-cleanout", label: "Garage Cleanouts", group: "services" },
  {
    path: "/construction-debris-removal",
    label: "Construction Debris",
    group: "services",
  },
  {
    path: "/commercial-junk-removal",
    label: "Commercial Junk Removal",
    group: "services",
  },
  {
    path: "/furniture-assembly",
    label: "Furniture Assembly",
    group: "services",
  },
  {
    path: "/downsizing-moving",
    label: "Downsizing & Home Transitions",
    group: "services",
  },
  {
    path: "/furniture-delivery",
    label: "Furniture Pickup & Delivery",
    group: "services",
  },
  { path: "/what-we-take", label: "What We Take", group: "services" },
  { path: "/service-areas", label: "All Service Areas", group: "areas" },
  { path: "/service-areas/port-huron", label: "Port Huron", group: "areas" },
  { path: "/service-areas/fort-gratiot", label: "Fort Gratiot", group: "areas" },
  { path: "/service-areas/marysville", label: "Marysville", group: "areas" },
  {
    path: "/service-areas/kimball-township",
    label: "Kimball Township",
    group: "areas",
  },
  { path: "/service-areas/st-clair", label: "St. Clair", group: "areas" },
  { path: "/service-areas/marine-city", label: "Marine City", group: "areas" },
  { path: "/service-areas/smiths-creek", label: "Smiths Creek", group: "areas" },
  { path: "/service-areas/romeo", label: "Romeo", group: "areas" },
  { path: "/service-areas/imlay-city", label: "Imlay City", group: "areas" },
  { path: "/service-areas/lapeer", label: "Lapeer", group: "areas" },
  {
    path: "/service-areas/clinton-township",
    label: "Clinton Township",
    group: "areas",
  },
  { path: "/service-areas/burton", label: "Burton", group: "areas" },
  { path: "/service-areas/grand-blanc", label: "Grand Blanc", group: "areas" },
  { path: "/service-areas/algonac", label: "Algonac", group: "areas" },
  { path: "/service-areas/lexington", label: "Lexington", group: "areas" },
  {
    path: "/service-areas/port-sanilac",
    label: "Port Sanilac",
    group: "areas",
  },
  { path: "/service-areas/memphis", label: "Memphis", group: "areas" },
  { path: "/service-areas/richmond", label: "Richmond", group: "areas" },
  {
    path: "/service-areas/new-baltimore",
    label: "New Baltimore",
    group: "areas",
  },
  {
    path: "/service-areas/chesterfield",
    label: "Chesterfield",
    group: "areas",
  },
  { path: "/service-areas/new-haven", label: "New Haven", group: "areas" },
  { path: "/service-areas/armada", label: "Armada", group: "areas" },
  {
    path: "/service-areas/lenox-township",
    label: "Lenox & Ray Township",
    group: "areas",
  },
  {
    path: "/service-areas/macomb-county",
    label: "Macomb County",
    group: "areas",
  },
  { path: "/service-areas/utica", label: "Utica", group: "areas" },
  {
    path: "/service-areas/shelby-township",
    label: "Shelby Township",
    group: "areas",
  },
  {
    path: "/service-areas/rochester-hills",
    label: "Rochester Hills",
    group: "areas",
  },
  { path: "/about", label: "About", group: "company" },
  { path: "/contact", label: "Contact", group: "company" },
  {
    path: "/work-with-junk-command",
    label: "Work With Junk Command",
    group: "company",
  },
];

export const KEPT_PATHS = KEPT_PAGES.map((page) => page.path);

export function isKeptPath(path: string): boolean {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return (KEPT_PATHS as string[]).includes(normalized);
}

export function isKeptServiceSlug(slug: string): boolean {
  return (KEPT_SERVICE_SLUGS as readonly string[]).includes(slug);
}

export function isKeptCitySlug(slug: string): boolean {
  return (KEPT_CITY_SLUGS as readonly string[]).includes(slug);
}

export const NOINDEX_FOLLOW_PATHS = ["/privacy", "/terms"] as const;

type RedirectRule = {
  source: string;
  destination: string;
};

const SERVICE_REDIRECTS: RedirectRule[] = [
  { source: "/mattress-removal", destination: "/furniture-removal" },
  { source: "/couch-removal", destination: "/furniture-removal" },
  { source: "/tv-removal", destination: "/appliance-removal" },
  { source: "/refrigerator-removal", destination: "/appliance-removal" },
  { source: "/basement-cleanout", destination: "/garage-cleanout" },
  { source: "/hoarder-cleanout", destination: "/estate-cleanout" },
  { source: "/foreclosure-cleanout", destination: "/estate-cleanout" },
  { source: "/shed-removal", destination: "/construction-debris-removal" },
  { source: "/deck-removal", destination: "/construction-debris-removal" },
  { source: "/yard-debris-removal", destination: "/construction-debris-removal" },
  { source: "/brush-removal", destination: "/construction-debris-removal" },
  { source: "/electronics-recycling", destination: "/what-we-take" },
];

const CITY_REDIRECTS: RedirectRule[] = [
  { source: "/service-areas/kimball", destination: "/service-areas/kimball-township" },
  { source: "/service-areas/clyde-township", destination: "/service-areas/kimball-township" },
  { source: "/service-areas/anchorville", destination: "/service-areas/marysville" },
  { source: "/service-areas/yale", destination: "/service-areas/port-huron" },
  { source: "/service-areas/croswell", destination: "/service-areas/port-huron" },
  { source: "/service-areas/emmett", destination: "/service-areas/kimball-township" },
  { source: "/service-areas/capac", destination: "/service-areas/port-huron" },
  { source: "/service-areas/attica", destination: "/service-areas/port-huron" },
  { source: "/service-areas/almont", destination: "/service-areas/port-huron" },
  { source: "/service-areas/dryden", destination: "/service-areas/port-huron" },
  { source: "/service-areas/metamora", destination: "/service-areas/port-huron" },
  { source: "/service-areas/st-clair-county", destination: "/service-areas/port-huron" },
  { source: "/service-areas/marinecity", destination: "/service-areas/marine-city" },
  { source: "/service-areas/marine-city-mi", destination: "/service-areas/marine-city" },
  { source: "/service-areas/smithscreek", destination: "/service-areas/smiths-creek" },
  { source: "/service-areas/smiths_creek", destination: "/service-areas/smiths-creek" },
  { source: "/service-areas/smiths-creek-mi", destination: "/service-areas/smiths-creek" },
  { source: "/service-areas/romeo-mi", destination: "/service-areas/romeo" },
  { source: "/service-areas/imlay", destination: "/service-areas/imlay-city" },
  { source: "/service-areas/imlaycity", destination: "/service-areas/imlay-city" },
  { source: "/service-areas/imlay-city-mi", destination: "/service-areas/imlay-city" },
  { source: "/service-areas/lapeer-mi", destination: "/service-areas/lapeer" },
  { source: "/service-areas/lapeer-city", destination: "/service-areas/lapeer" },
];

const STATIC_REDIRECTS: RedirectRule[] = [
  {
    source: "/port-huron-trash-bulk-pickup",
    destination: "/service-areas/port-huron",
  },
  { source: "/services", destination: "/" },
  { source: "/pricing", destination: "/" },
  { source: "/reviews", destination: "/" },
  { source: "/meet-the-crew", destination: "/about" },
  { source: "/veteran-owned", destination: "/about" },
  { source: "/careers", destination: "/work-with-junk-command" },
  { source: "/gallery", destination: "/" },
  { source: "/faqs", destination: "/" },
  { source: "/what-we-dont-take", destination: "/what-we-take" },
  { source: "/guides", destination: "/" },
  { source: "/book-online", destination: "/contact" },
  { source: "/blog", destination: "/" },
  { source: "/garage-sale-trail", destination: "/" },
  { source: "/partners", destination: "/about" },
  { source: "/responsible-disposal", destination: "/what-we-take" },
];

const CONTENT_REDIRECTS: RedirectRule[] = [
  { source: "/blog/how-much-does-junk-removal-cost-in-michigan", destination: "/" },
  { source: "/blog/how-to-clean-out-a-garage", destination: "/garage-cleanout" },
  {
    source: "/blog/10-things-you-should-never-throw-away",
    destination: "/what-we-take",
  },
  {
    source: "/blog/how-to-dispose-of-a-hot-tub",
    destination: "/hot-tub-removal",
  },
  {
    source: "/blog/estate-cleanout-checklist",
    destination: "/estate-cleanout",
  },
  { source: "/blog/moving-checklist-michigan", destination: "/" },
  {
    source: "/blog/preparing-for-a-foreclosure-cleanout",
    destination: "/estate-cleanout",
  },
  {
    source: "/guides/same-day-junk-removal-port-huron",
    destination: "/service-areas/port-huron",
  },
  { source: "/guides/what-junk-do-you-remove", destination: "/what-we-take" },
  {
    source: "/guides/furniture-removal-blue-water-area",
    destination: "/furniture-removal",
  },
  { source: "/guides/how-much-does-junk-removal-cost", destination: "/" },
  {
    source: "/guides/junk-command-service-areas",
    destination: "/service-areas/port-huron",
  },
  {
    source: "/guides/heavy-appliance-removal",
    destination: "/appliance-removal",
  },
  {
    source: "/guides/estate-garage-cleanouts-when-to-hire",
    destination: "/estate-cleanout",
  },
  { source: "/guides/licensed-insured-junk-hauler", destination: "/about" },
  { source: "/guides/junk-removal-lapeer", destination: "/service-areas/lapeer" },
  { source: "/guides/junk-removal-romeo", destination: "/service-areas/romeo" },
  { source: "/guides/junk-removal-marine-city", destination: "/service-areas/marine-city" },
  { source: "/guides/junk-removal-imlay-city", destination: "/service-areas/imlay-city" },
  { source: "/guides/junk-removal-smiths-creek", destination: "/service-areas/smiths-creek" },
  { source: "/blog/junk-removal-lapeer", destination: "/service-areas/lapeer" },
  { source: "/blog/junk-removal-romeo", destination: "/service-areas/romeo" },
  { source: "/blog/junk-removal-marine-city", destination: "/service-areas/marine-city" },
  { source: "/blog/junk-removal-imlay-city", destination: "/service-areas/imlay-city" },
  { source: "/blog/junk-removal-smiths-creek", destination: "/service-areas/smiths-creek" },
];

const CATCH_ALL_REDIRECTS: RedirectRule[] = [
  { source: "/blog/:slug", destination: "/" },
  { source: "/guides/:slug", destination: "/" },
  { source: "/partners/:slug", destination: "/about" },
];

export const PERMANENT_REDIRECTS: RedirectRule[] = [
  ...SERVICE_REDIRECTS,
  ...CITY_REDIRECTS,
  ...STATIC_REDIRECTS,
  ...CONTENT_REDIRECTS,
  ...CATCH_ALL_REDIRECTS,
];

export function pagesInGroup(group: (typeof KEPT_PAGES)[number]["group"]) {
  return KEPT_PAGES.filter((page) => page.group === group);
}

/**
 * Real last-content-change dates for sitemap lastmod.
 * Use the date the page's unique copy last changed — never Date.now() on every build.
 */
export const DEFAULT_PAGE_LASTMOD = "2026-12-04";

export const PAGE_LASTMOD: Partial<Record<KeptPath, string>> = {
  "/": "2026-12-10",
  "/senior-transition": "2026-12-10",
  "/storage-unit-cleanout": "2026-12-10",
  "/about": "2026-12-10",
  "/contact": "2026-12-10",
  "/furniture-removal": "2026-12-10",
  "/appliance-removal": "2026-12-10",
  "/garage-cleanout": "2026-12-10",
  "/hot-tub-removal": "2026-12-10",
  "/furniture-delivery": "2026-12-10",
  "/service-areas": "2026-12-10",
  "/service-areas/fort-gratiot": "2026-12-10",
  "/service-areas/marysville": "2026-12-10",
  "/service-areas/kimball-township": "2026-12-10",
  "/service-areas/smiths-creek": "2026-12-10",
  "/service-areas/marine-city": "2026-12-10",
  "/service-areas/romeo": "2026-12-10",
  "/service-areas/lapeer": "2026-12-10",
  "/service-areas/port-huron": "2026-12-10",
  "/service-areas/clinton-township": "2026-12-10",
  "/service-areas/burton": "2026-12-10",
  "/service-areas/grand-blanc": "2026-12-10",
  "/service-areas/algonac": "2026-12-10",
  "/service-areas/lexington": "2026-12-10",
  "/service-areas/port-sanilac": "2026-12-10",
  "/service-areas/memphis": "2026-12-10",
  "/service-areas/richmond": "2026-12-10",
  "/service-areas/new-baltimore": "2026-12-10",
  "/service-areas/chesterfield": "2026-12-10",
  "/service-areas/new-haven": "2026-12-10",
  "/service-areas/armada": "2026-12-10",
  "/service-areas/lenox-township": "2026-12-10",
  "/service-areas/macomb-county": "2026-12-10",
  "/service-areas/utica": "2026-12-10",
  "/service-areas/shelby-township": "2026-12-10",
  "/service-areas/rochester-hills": "2026-12-10",
  "/service-areas/imlay-city": "2026-12-10",
};

export function pageLastModified(path: KeptPath): Date {
  return new Date(`${PAGE_LASTMOD[path] ?? DEFAULT_PAGE_LASTMOD}T00:00:00Z`);
}
