import type { LocationRegionId } from "@/data/locations/types";

export type LocationRegion = {
  id: LocationRegionId | "st-clair" | "macomb" | "lapeer" | "genesee" | "sanilac";
  name: string;
  heading: string;
  description: string;
  slugs: string[];
};

/** Geographic clusters for the Areas We Serve hub. Order is display order. */
export const LOCATION_REGIONS: LocationRegion[] = [
  {
    id: "st-clair",
    name: "St. Clair County",
    heading: "St. Clair County",
    description:
      "Junk Command’s home map — Port Huron, the river towns, lakeshore, and townships we already run from our Port Huron base.",
    slugs: [
      "port-huron",
      "fort-gratiot",
      "marysville",
      "kimball-township",
      "smiths-creek",
      "st-clair",
      "marine-city",
      "algonac",
    ],
  },
  {
    id: "macomb",
    name: "Macomb County",
    heading: "Macomb County",
    description:
      "Northern and eastern Macomb County on routes we already run from Port Huron, plus a county hub for towns without their own page yet.",
    slugs: [
      "macomb-county",
      "new-baltimore",
      "chesterfield",
      "richmond",
      "memphis",
      "new-haven",
      "armada",
      "lenox-township",
      "romeo",
      "utica",
      "shelby-township",
      "clinton-township",
    ],
  },
  {
    id: "lapeer",
    name: "Lapeer County",
    heading: "Lapeer County",
    description:
      "I-69 and M-53 stops west of Port Huron. Imlay City and Lapeer are scheduled corridor towns, not extra storefronts.",
    slugs: ["imlay-city", "lapeer"],
  },
  {
    id: "oakland",
    name: "Oakland County",
    heading: "Oakland County",
    description:
      "Rochester Hills sits in Oakland County, west of Shelby Township across Dequindre Road — farther than our Macomb stops, scheduled as a western route.",
    slugs: ["rochester-hills"],
  },
  {
    id: "genesee",
    name: "Genesee County",
    heading: "Genesee County",
    description:
      "Western I-69 / I-75 towns we serve as scheduled service-area stops from Port Huron.",
    slugs: ["burton", "grand-blanc"],
  },
  {
    id: "sanilac",
    name: "Sanilac County",
    heading: "Sanilac County",
    description:
      "Lake Huron villages north of Port Huron on the M-25 lakeshore.",
    slugs: ["lexington", "port-sanilac"],
  },
];
