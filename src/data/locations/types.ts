export type LocationLayout = "editorial" | "split" | "gallery";

export type LocationRegionId =
  | "blue-water"
  | "i69-corridor"
  | "north-macomb"
  | "southern-lapeer"
  | "also-served"
  | "county"
  | "oakland";

export type LocationImageRole = "hero" | "intro" | "services" | "cleanout" | "gallery";

export type LocationImage = {
  src: string;
  alt: string;
  caption: string;
  role: LocationImageRole;
};

export type LocationFaq = {
  question: string;
  answer: string;
};

/** Verifiable local notes for indexed city pages. Omit anything that is not sourced. */
export type LocationLocalContext = {
  municipality: string;
  neighborhoods: string;
  landmarks: string;
  disposal: string;
};

export type LocationExtraSection = {
  heading: string;
  body: string[];
};

export type LocationPage = {
  slug: string;
  name: string;
  county: string;
  regionId: LocationRegionId;
  isCounty?: boolean;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  eyebrow: string;
  heroIntro: string;
  localIntro: string[];
  introHeading?: string;
  localContext?: LocationLocalContext;
  localContextHeading?: string;
  featuredServiceSlugs: string[];
  servicesIntro: string;
  servicesHeading?: string;
  cleanoutHeading: string;
  cleanoutBody: string[];
  extraSections?: LocationExtraSection[];
  midCtaTitle: string;
  midCtaDescription: string;
  nearbySlugs: string[];
  nearbyHeading?: string;
  mapHeading?: string;
  faqs: LocationFaq[];
  layout: LocationLayout;
  images: LocationImage[];
};
