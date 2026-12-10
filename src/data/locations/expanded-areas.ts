import type { LocationPage } from "@/data/locations/types";
import { buildLocationImages } from "@/data/locations/images";

/** Kept service slugs only — no unpublished or retired service paths. */
const FEATURED = [
  "furniture-removal",
  "appliance-removal",
  "garage-cleanout",
  "estate-cleanout",
  "hot-tub-removal",
  "property-cleanout",
] as const;

/**
 * New indexed city pages (Clinton Township, Burton, Grand Blanc, Port Sanilac).
 * Copy is limited to verifiable geography and the site's published service model.
 * No past-job claims, no guaranteed arrival times (same-day/next-day is an aim, first-come first-served), no invented landmarks or stats.
 */
export const EXPANDED_AREA_LOCATIONS: LocationPage[] = [
  {
    slug: "clinton-township",
    name: "Clinton Township",
    county: "Macomb County",
    regionId: "also-served",
    layout: "split",
    eyebrow: "Serving Clinton Township",
    metaTitle: "Junk Removal Clinton Township, MI | Macomb County | Junk Command",
    metaDescription:
      "Junk removal in Clinton Township, Macomb County. Furniture, appliances, garage and condo cleanouts. Text photos for a price you approve first. 810-242-0429.",
    h1: "Junk Removal in Clinton Township, Macomb County",
    introHeading: "Hall Road, Gratiot, and the Clinton River",
    heroIntro:
      "Junk Command provides junk removal in Clinton Township, Macomb County — furniture, appliances, garage and property cleanouts, and hot tub removal. Send photos for a free estimate. You approve the price before we load.",
    localIntro: [
      "Clinton Charter Township is in Macomb County, southwest of Junk Command’s Port Huron base. Hall Road (M-59) and Gratiot Avenue are the main corridors, and the Clinton River runs through the township. Housing here includes single-family neighborhoods as well as condo and apartment communities, so access, parking, and stairs matter when we quote a pickup.",
      "We are a service-area crew based in Port Huron, not a Clinton Township storefront. If you live here, tell us the community or nearest cross streets, the floor if you are in a condo or apartment, and any loading rules when you send photos. [Shelby Township](/service-areas/shelby-township), [Utica](/service-areas/utica), and [Chesterfield](/service-areas/chesterfield) are other Macomb stops. [Romeo](/service-areas/romeo) sits farther north on M-53.",
      "Typical loads are sofas, mattresses, refrigerators, washers, boxed household clutter, and garage overflow. [Furniture removal](/furniture-removal) and [appliance removal](/appliance-removal) can usually share one visit. A packed garage is a [garage cleanout](/garage-cleanout). A whole house or rental unit is a [property cleanout](/property-cleanout) or [estate cleanout](/estate-cleanout). A backyard spa is [hot tub removal](/hot-tub-removal).",
      "Pricing is the same published model as the rest of the site: Curbside Command starts at $99 when qualifying items are already outside, and full-service Command starts at $129 when we carry items out. Larger loads are quoted by how much space they take in the truck. Photos of the items and the path out get you a number. You approve it before we load.",
    ],
    localContext: {
      municipality:
        "Clinton Charter Township, Macomb County, Michigan, along Hall Road (M-59) and Gratiot Avenue, with the Clinton River running through the township.",
      neighborhoods:
        "Single-family neighborhoods and condo or apartment communities are both common. If you are in an upper-floor unit, mention the floor, elevator or stair access, and any building loading rules when you send photos.",
      landmarks:
        "Well-known markers in the township include the Clinton River, Macomb Community College’s Center Campus, Henry Ford Macomb Hospital, and The Mall at Partridge Creek on Hall Road.",
      disposal:
        "Household curbside trash is arranged through the township or its contracted hauler, and bulk rules can differ from a junk-hauler job. Furniture still inside, appliances, garage or property cleanouts, and hot tubs are the work Junk Command quotes from photos.",
    },
    featuredServiceSlugs: [...FEATURED],
    servicesIntro:
      "Clinton Township bookings are quoted the same way as the rest of our map: [furniture removal](/furniture-removal), [appliance removal](/appliance-removal), [garage cleanouts](/garage-cleanout), [property cleanouts](/property-cleanout), [estate cleanouts](/estate-cleanout), and [hot tub removal](/hot-tub-removal).",
    cleanoutHeading: "Property and Estate Cleanouts",
    cleanoutBody: [
      "If a house, condo, or rental needs more than a few bulky items removed, send photos of each room that has to be cleared. Junk Command quotes property and estate cleanouts by truck volume and access — stairs, elevators, and parking included — and you approve the price before we load.",
      "We haul the contents and leave the space broom-clean. Deep cleaning, repairs, and building management notices stay with you or the trades you hire.",
    ],
    midCtaTitle: "Need Junk Gone in Clinton Township?",
    midCtaDescription:
      "Send photos of the items and the path out. Junk Command will quote a Clinton Township pickup before we load.",
    nearbySlugs: [
      "chesterfield",
      "shelby-township",
      "utica",
      "romeo",
      "macomb-county",
    ],
    extraSections: [
      {
        heading: "Condos, apartments, and Hall Road access",
        body: [
          "Clinton Township housing includes single-family streets and a large share of condo and apartment communities. Upper-floor units need the floor, elevator or stairs, and any building loading rule in the photo request. Groesbeck, Gratiot, and Hall Road (M-59) are the corridors people use to describe parking. We stage neatly. We do not occupy a dock the association does not allow.",
          "This is western-central Macomb, farther from Port Huron than Richmond or New Baltimore. We schedule it on a Macomb route. We aim to offer same-day or next-day service whenever our schedule allows. Appointments are booked on a first-come, first-served basis.",
        ],
      },
    ],
    faqs: [
      {
        question: "How much does junk removal cost in Clinton Township?",
        answer:
          "Price is based on truck space and access. Curbside Command starts at $99 when qualifying items are already outside. Full-service Command starts at $129 when we carry items out. You approve the price before we load. Photos of the items and the path out — including stairs or an elevator — help.",
      },
      {
        question: "Can you remove furniture from a condo or apartment?",
        answer:
          "Yes, when there is a safe path. Tell us the floor, whether there is an elevator, and any loading or parking rules when you send photos so we can plan the visit.",
      },
      {
        question: "Do I have to move everything to the curb first?",
        answer:
          "No. If items are safely accessible, we remove them from rooms, garages, and storage areas. You do not need to stage a pile at the street first.",
      },
      {
        question: "How do I get a quote?",
        answer:
          "Use the free estimate form on this page or text photos to 810-242-0429. Include the address, the items, and notes about stairs, parking, or building rules.",
      },
    ],
    images: buildLocationImages(
      "Clinton Township",
      "Macomb County",
      "urban",
    ),
  },
  {
    slug: "burton",
    name: "Burton",
    county: "Genesee County",
    regionId: "also-served",
    layout: "editorial",
    eyebrow: "Serving Burton",
    metaTitle: "Junk Removal Burton, MI | Genesee County | Junk Command",
    metaDescription:
      "Junk removal in Burton, Genesee County, east of Flint on I-69. Furniture, appliances, and garage cleanouts. Free photo estimate. Call 810-242-0429.",
    h1: "Junk Removal in Burton, Michigan (East of Flint)",
    introHeading: "I-69 east of Flint, not St. Clair County",
    heroIntro:
      "Junk Command provides junk removal in Burton, a Genesee County city next to Flint. We haul furniture, appliances, garage and property cleanouts, and hot tubs. Send photos for a free estimate.",
    localIntro: [
      "Burton sits in Genesee County, just east of Flint, along the I-69 corridor west of [Lapeer](/service-areas/lapeer). Junk Command is based in Port Huron and serves Burton as a scheduled service-area stop, not a local shop. The drive is farther than our St. Clair County towns, so we plan the visit from photos and confirm a window that fits a westbound route.",
      "We take household furniture, appliances, boxed clutter, and garage overflow. [Furniture removal](/furniture-removal) and [appliance removal](/appliance-removal) can usually be combined. Larger jobs are [garage cleanouts](/garage-cleanout), [property cleanouts](/property-cleanout), or [estate cleanouts](/estate-cleanout). A spa that has to come out of the yard is [hot tub removal](/hot-tub-removal).",
      "Pricing follows the same published floors as the rest of the site: curbside from $99 when qualifying items are already outside, full-service from $129 when we carry items out, and larger loads quoted by truck volume. You approve the number before we load. Nearby on the same western map are [Grand Blanc](/service-areas/grand-blanc) and [Imlay City](/service-areas/imlay-city).",
    ],
    localContext: {
      municipality:
        "City of Burton, Genesee County, Michigan, east of Flint along the I-69 corridor.",
      neighborhoods:
        "Residential streets and commercial corridors sit around I-69 and the roads that connect Burton with Flint. Tell us the nearest cross streets and any long carries or tight access when you send photos.",
      landmarks:
        "Burton is commonly described in relation to Flint and I-69. If your pickup is close to a specific entrance, parking lot, or named road, include that with the photos so we can plan the truck.",
      disposal:
        "City or private curbside programs have their own bulk rules. Loads that are still inside, larger than a single bulk item, or include a hot tub or a garage or property cleanout are the jobs Junk Command quotes from photos.",
    },
    featuredServiceSlugs: [...FEATURED],
    servicesIntro:
      "Burton pickups are quoted for [furniture removal](/furniture-removal), [appliance removal](/appliance-removal), [garage cleanouts](/garage-cleanout), [property cleanouts](/property-cleanout), and [hot tub removal](/hot-tub-removal).",
    cleanoutHeading: "Property and Garage Cleanouts",
    cleanoutBody: [
      "If a garage, house, or rental needs to be cleared, send photos of each area. We quote by how much space the load takes in the truck, plus access, and we confirm the plan before we drive west from Port Huron.",
      "We haul what you want gone and leave the space broom-clean. Repairs, deep cleaning, and anything restricted stay off the truck — ask if you are unsure.",
    ],
    midCtaTitle: "Need Junk Gone in Burton?",
    midCtaDescription:
      "Send photos and your address. Junk Command will quote a Burton pickup and confirm a window on a westbound route.",
    nearbySlugs: ["grand-blanc", "lapeer", "imlay-city", "port-huron"],
    extraSections: [
      {
        heading: "A westbound I-69 stop from Port Huron",
        body: [
          "Burton is a Genesee County city next to Flint, not a Blue Water neighborhood. We plan the visit from photos and confirm a window that fits a westbound route past [Lapeer](/service-areas/lapeer) and [Imlay City](/service-areas/imlay-city). We aim to offer same-day or next-day service whenever our schedule allows. Appointments are booked on a first-come, first-served basis.",
          "Tell us the nearest I-69 exit or cross streets. Commercial corridors and residential streets have different truck parking. You approve the price before we load.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do you come to Burton from Port Huron?",
        answer:
          "Yes. Junk Command is based in Port Huron and serves Burton as a service area. There is no Burton storefront. We confirm a scheduled window from photos before we drive west.",
      },
      {
        question: "How much does junk removal cost in Burton?",
        answer:
          "Volume and access set the price. Curbside Command starts at $99. Full-service Command starts at $129. Larger loads are quoted from photos. You approve the price before we load.",
      },
      {
        question: "Do I have to move items to the curb?",
        answer:
          "No. If items are safely accessible, we carry them out of the home or garage.",
      },
      {
        question: "How do I get a quote?",
        answer:
          "Use the free estimate form or text photos to 810-242-0429. Include the Burton address and any notes about parking or stairs.",
      },
    ],
    images: buildLocationImages("Burton", "Genesee County", "urban"),
  },
  {
    slug: "grand-blanc",
    name: "Grand Blanc",
    county: "Genesee County",
    regionId: "also-served",
    layout: "split",
    eyebrow: "Serving Grand Blanc",
    metaTitle: "Junk Removal Grand Blanc, MI | Genesee County | Junk Command",
    metaDescription:
      "Junk removal in the City of Grand Blanc, Genesee County. Furniture, appliances, and garage cleanouts. Note city vs township. Free photo estimate. 810-242-0429.",
    h1: "Junk Removal in Grand Blanc, Michigan",
    introHeading: "City of Grand Blanc, south of Flint",
    heroIntro:
      "Junk Command provides junk removal in the City of Grand Blanc, Genesee County, south of Flint. Send photos of the furniture, appliances, garage, or hot tub you need hauled. You approve the price before we load.",
    localIntro: [
      "Grand Blanc is a Genesee County city south of Flint, distinct from Grand Blanc Township. If your address is in the township rather than the city, say so when you send photos so we can plan the stop correctly. Junk Command is based in Port Huron and treats Grand Blanc as a scheduled service-area visit on a western route, not a local office.",
      "I-75 and the roads toward [Burton](/service-areas/burton) and Flint are the usual way people describe a Grand Blanc address. We haul household furniture, appliances, boxed clutter, and garage contents. [Furniture removal](/furniture-removal), [appliance removal](/appliance-removal), a [garage cleanout](/garage-cleanout), a [property cleanout](/property-cleanout), or [hot tub removal](/hot-tub-removal) are all quoted the same way: from photos, before we load.",
      "Pricing is the published sitewide model — curbside from $99, full-service from $129, larger loads by truck volume. Nearby indexed pages include [Burton](/service-areas/burton), [Lapeer](/service-areas/lapeer), and [Imlay City](/service-areas/imlay-city).",
    ],
    localContext: {
      municipality:
        "City of Grand Blanc, Genesee County, Michigan, south of Flint. Grand Blanc Township is a separate municipality — tell us which one you are in when you send photos.",
      neighborhoods:
        "Residential streets and commercial corridors around I-75 and the roads toward Burton and Flint. Include the nearest cross streets and any gated or tight access with your photos.",
      landmarks:
        "Grand Blanc is commonly placed south of Flint along the I-75 corridor. If a named road or entrance helps us find the property, add it to the estimate request.",
      disposal:
        "Curbside bulk rules depend on the city or township hauler. Junk Command quotes jobs that are still inside, larger than a single bulk set-out, or that include a hot tub, garage cleanout, or property cleanout.",
    },
    featuredServiceSlugs: [...FEATURED],
    servicesIntro:
      "Grand Blanc work is quoted for [furniture removal](/furniture-removal), [appliance removal](/appliance-removal), [garage cleanouts](/garage-cleanout), [property cleanouts](/property-cleanout), [estate cleanouts](/estate-cleanout), and [hot tub removal](/hot-tub-removal).",
    cleanoutHeading: "Property and Estate Cleanouts",
    cleanoutBody: [
      "When a house or rental has to be emptied, send photos of every room that is in scope. We confirm the price and the plan before the truck leaves Port Huron.",
      "We remove the contents and leave the space broom-clean. We do not do repairs or deep cleaning, and we do not take restricted materials — ask if you are unsure what can go on the truck.",
    ],
    midCtaTitle: "Need Junk Gone in Grand Blanc?",
    midCtaDescription:
      "Send photos and note whether the address is in the city or the township. Junk Command will quote the pickup before we load.",
    nearbySlugs: ["burton", "lapeer", "imlay-city", "romeo"],
    extraSections: [
      {
        heading: "City vs Grand Blanc Township",
        body: [
          "The City of Grand Blanc and Grand Blanc Township are separate municipalities. The address line is not enough if you skip which one. Tell us city or township when you send photos so we plan the stop correctly.",
          "This is a scheduled western service-area visit from Port Huron, grouped with Burton on an I-75 / I-69 map — not a local Grand Blanc shop. We aim to offer same-day or next-day service whenever our schedule allows. Appointments are booked on a first-come, first-served basis.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do you serve Grand Blanc Township as well as the city?",
        answer:
          "Tell us the full address and whether you are in the City of Grand Blanc or Grand Blanc Township when you request a quote. We confirm coverage from that address and the photos.",
      },
      {
        question: "How much does junk removal cost in Grand Blanc?",
        answer:
          "Volume and access set the price. Curbside Command starts at $99. Full-service Command starts at $129. You approve the number before we load.",
      },
      {
        question: "Are you based in Grand Blanc?",
        answer:
          "No. Junk Command is based in Port Huron and serves Grand Blanc as a service area. We schedule the visit from photos before we drive west.",
      },
      {
        question: "How do I get a quote?",
        answer:
          "Use the free estimate form on this page or text photos to 810-242-0429.",
      },
    ],
    images: buildLocationImages("Grand Blanc", "Genesee County", "urban"),
  },
  {
    slug: "port-sanilac",
    name: "Port Sanilac",
    county: "Sanilac County",
    regionId: "also-served",
    layout: "gallery",
    eyebrow: "Serving Port Sanilac",
    metaTitle: "Junk Removal Port Sanilac, MI | Sanilac County | Junk Command",
    metaDescription:
      "Junk removal in Port Sanilac on Lake Huron. Cottage, garage, and furniture haul-away north of Lexington on M-25. Free photo estimate. 810-242-0429.",
    h1: "Junk Removal in Port Sanilac on Lake Huron",
    introHeading: "M-25 north of Lexington",
    heroIntro:
      "Junk Command provides junk removal in Port Sanilac, a Sanilac County village on Lake Huron, north of Lexington on M-25. Send photos of the furniture, appliances, cottage or garage items, or hot tub you need hauled.",
    localIntro: [
      "Port Sanilac is a small Lake Huron village in Sanilac County, on M-25 north of [Lexington](/service-areas/lexington). Year-round homes and seasonal places share the same access questions: a driveway off M-25, a tight village street, a garage or shed, or a path from a porch or yard to where a truck can park.",
      "Junk Command is based in Port Huron and serves Port Sanilac as a northern lakeshore stop, not a local shop. We haul household furniture, mattresses, appliances, boxed clutter, and garage or shed overflow. [Furniture removal](/furniture-removal) and [appliance removal](/appliance-removal) can share a visit. Cottage and garage piles are a [garage cleanout](/garage-cleanout) or [property cleanout](/property-cleanout). A spa is [hot tub removal](/hot-tub-removal).",
      "Pricing is the same as the rest of the site: curbside from $99, full-service from $129, larger loads by truck volume, approved before we load. Nearby indexed pages include [Lexington](/service-areas/lexington), [Fort Gratiot](/service-areas/fort-gratiot), and [Port Huron](/service-areas/port-huron).",
    ],
    localContext: {
      municipality:
        "Village of Port Sanilac, Sanilac County, Michigan, on M-25 and the Lake Huron shore, north of Lexington.",
      neighborhoods:
        "The village is compact, with homes and seasonal places near the harbor and along M-25. Tell us about parking, a long carry, or a shed or garage that is separate from the house.",
      landmarks:
        "Port Sanilac is known for its harbor and the Port Sanilac Light on the Lake Huron shore. If a landmark or road name helps us find the property, include it with the photos.",
      disposal:
        "Village or county curbside programs have their own limits for bulk items. Cottage cleanouts, items still inside, appliances, and hot tubs are quoted by Junk Command from photos.",
    },
    featuredServiceSlugs: [...FEATURED],
    servicesIntro:
      "Port Sanilac pickups are quoted for [furniture removal](/furniture-removal), [appliance removal](/appliance-removal), [garage cleanouts](/garage-cleanout), [property cleanouts](/property-cleanout), and [hot tub removal](/hot-tub-removal).",
    cleanoutHeading: "Cottage, Garage, and Property Cleanouts",
    cleanoutBody: [
      "Seasonal homes and garages often hold furniture, appliances, and boxed items that will not fit a regular trash pickup. Send photos of the rooms or buildings in scope, plus the path to the truck.",
      "We haul what you want gone and leave the space broom-clean. We do not do repairs or deep cleaning.",
    ],
    midCtaTitle: "Need Junk Gone in Port Sanilac?",
    midCtaDescription:
      "Send photos of the items and the path out. Junk Command will quote a Port Sanilac pickup before we load.",
    nearbySlugs: ["lexington", "fort-gratiot", "port-huron"],
    extraSections: [
      {
        heading: "Harbor village, not a dump run you do yourself",
        body: [
          "Port Sanilac is a small Lake Huron village. Harbor streets, M-25 parking, and a shed behind a seasonal house are the access problems. We come north from Port Huron on the lakeshore route with Lexington. We aim to offer same-day or next-day service whenever our schedule allows. Appointments are booked on a first-come, first-served basis.",
          "Cottage furniture plus a garage is usually one visit when the photos show both. Tell us about a long carry from a porch or a tight village street.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do you serve Port Sanilac from Port Huron?",
        answer:
          "Yes. We are based in Port Huron and serve Port Sanilac as a service area on the M-25 lakeshore, north of Lexington. There is no Port Sanilac storefront.",
      },
      {
        question: "How much does junk removal cost in Port Sanilac?",
        answer:
          "Volume and access set the price. Curbside Command starts at $99. Full-service Command starts at $129. Photos of the items and the path out help. You approve the price before we load.",
      },
      {
        question: "Can you haul cottage furniture and a garage in one visit?",
        answer:
          "Usually, yes, when the photos show the full scope and the load fits the truck. Tell us about both areas when you request the quote.",
      },
      {
        question: "How do I get a quote?",
        answer:
          "Use the free estimate form on this page or text photos to 810-242-0429.",
      },
    ],
    images: buildLocationImages(
      "Port Sanilac",
      "the Lake Huron shore",
      "waterfront",
    ),
  },
];
