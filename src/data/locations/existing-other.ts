import type { LocationPage } from "@/data/locations/types";
import {
  SERVICE_PRESETS,
  buildLocationImages,
} from "@/data/locations/images";

function migratedFaqs(name: string): LocationPage["faqs"] {
  return [
    {
      question: `How much does junk removal cost in ${name}?`,
      answer: `Pricing is based mainly on how much space the load takes in the truck, plus access. Photos get you a confirmed range before we arrive. Call or text 810-242-0429.`,
    },
    {
      question: `How soon can you schedule junk removal in ${name}?`,
      answer: `${name} is part of our regular service area. We aim to offer same-day or next-day service whenever our schedule allows. Appointments are booked on a first-come, first-served basis. Send photos and your timeline.`,
    },
    {
      question: "Do I have to move everything to the curb?",
      answer:
        "No. If items are safely accessible, our crew can remove them from rooms, basements, garages, sheds, or porches.",
    },
    {
      question: "Can you take furniture and appliances in one visit?",
      answer: `Yes. Combining bulky furniture, appliances, and general junk in one ${name} visit is common and usually more efficient than separate pickups.`,
    },
    {
      question: "Can I send photos for an estimate?",
      answer:
        "Yes. Use the free estimate form on this page or text photos to 810-242-0429.",
    },
  ];
}

export const ALSO_SERVED_LOCATIONS: LocationPage[] = [
  {
    slug: "yale",
    name: "Yale",
    county: "St. Clair County",
    regionId: "also-served",
    layout: "editorial",
    eyebrow: "Serving Yale",
    metaTitle: "Junk Removal Yale MI | Junk Command",
    metaDescription:
      "Need junk removal in Yale, Michigan? Junk Command hauls furniture, appliances, garages, and farm clutter in western St. Clair County. Get a free estimate.",
    h1: "Junk Removal in Yale, MI",
    heroIntro:
      "Yale cleanouts can mean a village basement, a farm garage, a rental house, or an estate with years of stored items. Junk Command brings Port Huron-based hauling west with upfront pricing.",
    localIntro: [
      "Yale sits where village blocks meet western St. Clair County farm roads. Main Street homes, outbuildings, older basements, and multi-generation storage all show up on the same map as Brockway, Avoca, and Yale Road.",
      "We plan Yale with Emmett, Capac, Croswell, and Kimball routes. Inherited contents, barn shelving, old appliances, and pre-listing cleanouts are the usual jobs.",
      "If the property has more than a few bulky pieces, [estate cleanouts](/estate-cleanout) and [garage cleanouts](/garage-cleanout) are the right fit. Nearby [Capac](/service-areas/capac) and [Emmett](/service-areas/emmett) sit on the same western roads.",
    ],
    featuredServiceSlugs: [...SERVICE_PRESETS.rural],
    servicesIntro:
      "Yale jobs mix [furniture removal](/furniture-removal), [appliance removal](/appliance-removal), garage and barn contents, and household junk that will not fit the weekly cart.",
    cleanoutHeading: "More Than Just Junk Pickup",
    cleanoutBody: [
      "Village homes can have older stairs while rural properties spread items across several buildings. Junk Command treats both as normal Yale work — estates, rentals, moving piles, and whole-property jobs.",
      "Send photos of each area that needs to be cleared so the quote matches the property.",
    ],
    midCtaTitle: "Got Junk in Yale?",
    midCtaDescription:
      "Village house, farm garage, or an estate cleanout — send photos and Junk Command will quote a western St. Clair County pickup.",
    nearbySlugs: ["capac", "emmett", "croswell", "kimball-township"],
    faqs: migratedFaqs("Yale"),
    images: buildLocationImages("Yale", "western St. Clair County", "rural"),
  },
  {
    slug: "croswell",
    name: "Croswell",
    county: "Sanilac County",
    regionId: "also-served",
    layout: "split",
    eyebrow: "Serving Croswell",
    metaTitle: "Junk Removal Croswell MI | Junk Command",
    metaDescription:
      "Need junk removal in Croswell, Michigan? Junk Command hauls furniture, appliances, and farm or cottage clutter in Sanilac County. Get a free estimate.",
    h1: "Junk Removal in Croswell, MI",
    heroIntro:
      "Croswell homes, farms, and village properties use Junk Command for hauling north of our Port Huron base. We clear furniture, appliances, garage clutter, and estate contents with full-service removal.",
    localIntro: [
      "Croswell connects inland Sanilac County with the Lake Huron corridor — village homes, farm shops, Black River properties, and seasonal cleanouts headed toward Lexington.",
      "We schedule Croswell with Lexington and Yale, including Main Street, Wells Street, Harrington Road, and roads outside the village. Farm garage clutter, cottage turnover items, and pre-sale cleanups are common.",
      "[Garage cleanouts](/garage-cleanout) and [estate cleanouts](/estate-cleanout) cover most of the larger jobs. We also serve [Lexington](/service-areas/lexington) on the lakeshore route.",
    ],
    featuredServiceSlugs: [...SERVICE_PRESETS.rural],
    servicesIntro:
      "Croswell loads include furniture, appliances, basement junk, estate contents, and mixed household debris. [Yard debris](/yard-debris-removal) can be included when it sits with the rest of the pile.",
    cleanoutHeading: "More Than Just Junk Pickup",
    cleanoutBody: [
      "Older village homes and rural outbuildings need a crew that can move from a careful interior pickup to a barn cleanout without losing the standard of work.",
      "We help Croswell customers clear homes, barns, garages, and seasonal properties so the space is usable again.",
    ],
    midCtaTitle: "Got Junk in Croswell?",
    midCtaDescription:
      "Village, farm, or cottage clutter — send photos and Junk Command will quote a Sanilac County pickup.",
    nearbySlugs: ["lexington", "yale", "capac", "emmett"],
    faqs: migratedFaqs("Croswell"),
    images: buildLocationImages("Croswell", "Sanilac County", "rural"),
  },
  {
    slug: "lexington",
    name: "Lexington",
    county: "Sanilac County",
    regionId: "also-served",
    layout: "gallery",
    eyebrow: "Serving Lexington",
    metaTitle: "Junk Removal Lexington, MI | Lake Huron Shore | Junk Command",
    metaDescription:
      "Junk removal in Lexington, Sanilac County, on Lake Huron. Cottage, harbor, and garage cleanouts on M-25. Free photo estimate. Call 810-242-0429.",
    h1: "Junk Removal in Lexington, Michigan (Lake Huron)",
    introHeading: "Harbor village on M-25",
    heroIntro:
      "Junk Command provides junk removal in Lexington, a Sanilac County village on Lake Huron, north of Port Huron on M-25. Send photos of the furniture, appliances, cottage or garage items, or hot tub you need hauled.",
    localIntro: [
      "Lexington sits on the Lake Huron shore in Sanilac County, on M-25 north of [Fort Gratiot](/service-areas/fort-gratiot) and [Port Huron](/service-areas/port-huron). The village has year-round homes and seasonal places, a harbor, and downtown blocks along the lakeshore. Parking, stairs, and the path from the house or garage to the truck are useful details to include with your photos.",
      "Junk Command is based in Port Huron and serves Lexington as a northern lakeshore service-area stop, not a local storefront. We haul household furniture, mattresses, appliances, boxed clutter, and garage overflow. [Furniture removal](/furniture-removal) and [appliance removal](/appliance-removal) can usually share one visit. Cottage and garage piles are a [garage cleanout](/garage-cleanout) or [property cleanout](/property-cleanout). A spa is [hot tub removal](/hot-tub-removal).",
      "Pricing is the same published model as the rest of the site: curbside from $99, full-service from $129, larger loads by truck volume, approved before we load. Nearby indexed pages include [Port Sanilac](/service-areas/port-sanilac), [Fort Gratiot](/service-areas/fort-gratiot), and [Port Huron](/service-areas/port-huron).",
    ],
    localContext: {
      municipality:
        "Village of Lexington, Sanilac County, Michigan, on M-25 and the Lake Huron shore, north of Port Huron and Fort Gratiot.",
      neighborhoods:
        "Homes and seasonal places near the harbor, downtown, and inland roads off M-25. Tell us about parking or a long carry when you send photos.",
      landmarks:
        "Lexington is commonly described by its harbor, the M-25 lakeshore, and Huron Avenue downtown. If a road or landmark helps us find the property, include it with the photos.",
      disposal:
        "Village or private curbside programs have their own bulk limits. Cottage cleanouts, items still inside, appliances, and hot tubs are quoted by Junk Command from photos.",
    },
    featuredServiceSlugs: [
      "furniture-removal",
      "appliance-removal",
      "garage-cleanout",
      "estate-cleanout",
      "hot-tub-removal",
      "property-cleanout",
    ],
    servicesIntro:
      "Lexington pickups are quoted for [furniture removal](/furniture-removal), [appliance removal](/appliance-removal), [garage cleanouts](/garage-cleanout), [property cleanouts](/property-cleanout), and [hot tub removal](/hot-tub-removal).",
    cleanoutHeading: "Cottage, Garage, and Property Cleanouts",
    cleanoutBody: [
      "If a cottage, garage, or house needs to be cleared, send photos of each area and the path to the truck. We quote by volume and access, and you approve the price before we load.",
      "We haul what you want gone and leave the space broom-clean. We do not do repairs or deep cleaning.",
    ],
    midCtaTitle: "Need Junk Gone in Lexington?",
    midCtaDescription:
      "Send photos of the items and the path out. Junk Command will quote a Lexington pickup before we load.",
    nearbySlugs: ["port-sanilac", "fort-gratiot", "port-huron", "marysville"],
    extraSections: [
      {
        heading: "Huron Avenue, the harbor, and seasonal houses",
        body: [
          "Lexington’s harbor, downtown Huron Avenue, and inland roads off M-25 are different truck problems. Seasonal cottages often mix porch furniture, a garage, and a shed. Send photos of each area and the parking.",
          "We come north from Port Huron on the lakeshore route. Port Sanilac is the next village up M-25. We aim to offer same-day or next-day service whenever our schedule allows. Appointments are booked on a first-come, first-served basis.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do you serve Lexington from Port Huron?",
        answer:
          "Yes. We are based in Port Huron and serve Lexington as a service area on the M-25 lakeshore. There is no Lexington storefront.",
      },
      {
        question: "How much does junk removal cost in Lexington?",
        answer:
          "Volume and access set the price. Curbside Command starts at $99. Full-service Command starts at $129. You approve the price before we load.",
      },
      {
        question: "Can you haul cottage furniture and garage items together?",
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
      "Lexington",
      "the Lake Huron shore",
      "waterfront",
    ),
  },
  {
    slug: "anchorville",
    name: "Anchorville",
    county: "St. Clair County",
    regionId: "also-served",
    layout: "editorial",
    eyebrow: "Serving Anchorville",
    metaTitle: "Junk Removal Anchorville MI | Junk Command",
    metaDescription:
      "Need junk removal in Anchorville, Michigan? Junk Command hauls furniture, appliances, and seasonal clutter near Anchor Bay. Get a free estimate.",
    h1: "Junk Removal in Anchorville, MI",
    heroIntro:
      "Anchorville residents call Junk Command for hauling near Anchor Bay, M-29, and Ira Township neighborhoods. We remove furniture, appliances, garage clutter, and seasonal items with upfront pricing.",
    localIntro: [
      "Anchorville sits between Algonac, New Baltimore, Chesterfield, and Ira Township — lake-season storage, waterfront influence, cottages, garages, and quiet residential roads.",
      "Patio furniture, grills, garage boxes, old appliances, mattresses, and shed clutter are the usual loads. Water-oriented properties can involve soft yards, deck steps, and narrow parking.",
      "We also serve [Algonac](/service-areas/algonac), [New Baltimore](/service-areas/new-baltimore), and [Chesterfield](/service-areas/chesterfield) on the same Anchor Bay route.",
    ],
    featuredServiceSlugs: [...SERVICE_PRESETS.waterfront],
    servicesIntro:
      "Anchorville jobs include [furniture removal](/furniture-removal), [appliance removal](/appliance-removal), [garage cleanouts](/garage-cleanout), and outdoor items after the season turns.",
    cleanoutHeading: "More Than Just Junk Pickup",
    cleanoutBody: [
      "Seasonal clutter and lake-area access need a hauler who still treats the home like a permanent residence.",
      "We help Anchorville customers clear space before summer, winter storage, listing photos, or a long-delayed garage project.",
    ],
    midCtaTitle: "Got Junk in Anchorville?",
    midCtaDescription:
      "Seasonal clutter, garage overflow, or household furniture — send photos and Junk Command will quote an Anchor Bay pickup.",
    nearbySlugs: ["algonac", "new-baltimore", "chesterfield", "marine-city"],
    faqs: migratedFaqs("Anchorville"),
    images: buildLocationImages(
      "Anchorville",
      "Anchor Bay",
      "waterfront",
    ),
  },
  {
    slug: "emmett",
    name: "Emmett",
    county: "St. Clair County",
    regionId: "also-served",
    layout: "split",
    eyebrow: "Serving Emmett",
    metaTitle: "Junk Removal Emmett MI | Junk Command",
    metaDescription:
      "Need junk removal in Emmett, Michigan? Junk Command handles rural homes, barns, garages, and estates in western St. Clair County. Get a free estimate.",
    h1: "Junk Removal in Emmett, MI",
    heroIntro:
      "Emmett cleanouts often involve country homes, barns, garages, sheds, and estate properties. Junk Command brings full-service hauling west with clear quotes and respectful crews.",
    localIntro: [
      "Emmett is a rural western St. Clair County community where country homes, farm properties, and larger lots can collect years of items before a serious cleanout begins.",
      "We route Emmett with Bryce Road, Emmett Road, the I-69 western corridor, Capac, Yale, and Memphis. Barn contents, spare refrigerators, estate items, and garage shelving are typical.",
      "Nearby [Capac](/service-areas/capac), [Yale](/service-areas/yale), and [Kimball Township](/service-areas/kimball-township) sit on the same western map. [Estate cleanouts](/estate-cleanout) cover the larger inherited-property jobs.",
    ],
    featuredServiceSlugs: [...SERVICE_PRESETS.rural],
    servicesIntro:
      "Emmett loads include furniture, appliances, basement boxes, barn and garage contents, and non-hazardous outdoor clutter.",
    cleanoutHeading: "More Than Just Junk Pickup",
    cleanoutBody: [
      "Long drives, gravel, sheds, barns, and items stored in several buildings are common. We plan truck placement and crew time from photos.",
      "We help Emmett residents clear rural properties without turning cleanup into several weekends of lifting and dump runs.",
    ],
    midCtaTitle: "Got Junk in Emmett?",
    midCtaDescription:
      "Rural garage, barn, or whole-property cleanout — send photos and Junk Command will quote a western county pickup.",
    nearbySlugs: ["capac", "yale", "memphis", "kimball-township"],
    faqs: migratedFaqs("Emmett"),
    images: buildLocationImages("Emmett", "western St. Clair County", "rural"),
  },
  {
    slug: "clyde-township",
    name: "Clyde Township",
    county: "St. Clair County",
    regionId: "also-served",
    layout: "gallery",
    eyebrow: "Serving Clyde Township",
    metaTitle: "Junk Removal Clyde Township MI | Junk Command",
    metaDescription:
      "Need junk removal in Clyde Township, Michigan? Junk Command hauls furniture, appliances, and garage clutter north of Port Huron. Get a free estimate.",
    h1: "Junk Removal in Clyde Township, MI",
    heroIntro:
      "Clyde Township residents call Junk Command for full-service hauling north of Port Huron and Fort Gratiot. We remove furniture, appliances, garage clutter, barn contents, and household junk.",
    localIntro: [
      "Clyde Township mixes rural roads, acreage homes, outbuildings, and properties between Port Huron, Fort Gratiot, and the northern corridor toward Burtchville and Lakeshore.",
      "Garage cleanouts, old appliances, basement boxes, barn storage, and mixed household junk that will not fit the weekly cart are the usual calls.",
      "We also serve [Fort Gratiot](/service-areas/fort-gratiot) and [Port Huron](/service-areas/port-huron) minutes away. [Garage cleanouts](/garage-cleanout) are the most common township request.",
    ],
    featuredServiceSlugs: [...SERVICE_PRESETS.rural],
    servicesIntro:
      "Clyde Township jobs include [furniture removal](/furniture-removal), [appliance removal](/appliance-removal), garages, barns, and estate contents.",
    cleanoutHeading: "More Than Just Junk Pickup",
    cleanoutBody: [
      "Long drives, gravel shoulders, and items stored away from the easiest loading point are common. A few photos and access notes help us plan the truck and crew.",
      "We help Clyde Township homeowners reclaim usable space without several weekends of dump runs.",
    ],
    midCtaTitle: "Got Junk in Clyde Township?",
    midCtaDescription:
      "Garage, barn, or household furniture — send photos and Junk Command will quote a northern township pickup.",
    nearbySlugs: [
      "fort-gratiot",
      "port-huron",
      "kimball-township",
      "lexington",
    ],
    faqs: migratedFaqs("Clyde Township"),
    images: buildLocationImages(
      "Clyde Township",
      "northern St. Clair County",
      "rural",
    ),
  },
  {
    slug: "lenox-township",
    name: "Lenox Township",
    county: "Macomb County",
    regionId: "also-served",
    layout: "editorial",
    eyebrow: "Lenox Township & Ray Township",
    metaTitle: "Junk Removal Lenox & Ray Township, MI | Junk Command",
    metaDescription:
      "Junk removal in Lenox Township and Ray Township, Macomb County. Rural lots, barns, and village-edge cleanouts. Free photo estimate. 810-242-0429.",
    h1: "Junk Removal in Lenox & Ray Township, MI",
    heroIntro:
      "Junk Command provides junk removal in Lenox Township and neighboring Ray Township, Macomb County — rural lots, barns, and the New Haven village edge. Send photos. You approve the price before we load.",
    introHeading: "Two townships on the northeastern Macomb map",
    localIntro: [
      "Lenox Township is a civil township in northeastern Macomb County (lenox-mi.gov). Township offices are at 63775 Gratiot Avenue, Lenox, MI 48050. ZIP codes include 48048 and 48050. The city of [Richmond](/service-areas/richmond) borders the township to the northeast. The Village of [New Haven](/service-areas/new-haven) sits in the south of Lenox Township and is the largest incorporated place there. Lenox is bordered to the east by St. Clair Township in St. Clair County.",
      "Ray Township sits west of this corridor (raytwp.org; offices at 64255 Wolcott Road, Ray, MI 48096). Ray’s published boundaries are 32 Mile on the north, 26 Mile on the south, a line one mile east of North Avenue on the east, and a line one mile west of Romeo Plank on the west. North Avenue and Romeo Plank are the major north–south roads; 26, 29, and 32 Mile run east–west. Wolcott Mill Metropark is a real Ray Township landmark — about 2,600 acres, described by the township as roughly ten percent of its land. We do not work in the metropark; we use it to find your road.",
      "This is a combined page because the jobs look alike: acreage, outbuildings, and village-edge houses rather than a dense suburban grid. Junk Command is based in Port Huron. We schedule Lenox and Ray with Richmond, New Haven, and [Chesterfield](/service-areas/chesterfield). There is no township storefront. We aim to offer same-day or next-day service whenever our schedule allows. Appointments are booked on a first-come, first-served basis.",
      "Typical loads: furniture from an inherited house, appliances, a packed garage, a barn that became storage, and leftover remodel debris that is mixed and non-hazardous. [Furniture removal](/furniture-removal) and [appliance removal](/appliance-removal) share a visit. Larger jobs are a [garage cleanout](/garage-cleanout), [property cleanout](/property-cleanout), or [estate cleanout](/estate-cleanout).",
      "Pricing is the published model: curbside from $99, full-service from $129, larger loads by volume, approved before we load. Nearby pages include New Haven, Richmond, Chesterfield, New Baltimore, and Armada.",
    ],
    localContextHeading: "Gratiot, 26 Mile, and Ray Township roads",
    localContext: {
      municipality:
        "Lenox Township (63775 Gratiot Avenue, Lenox, MI 48050; ZIPs 48048 and 48050) and Ray Township (64255 Wolcott Road, Ray, MI 48096), both in Macomb County.",
      neighborhoods:
        "Lenox: village-edge lots around New Haven, rural roads toward Richmond, and the Chesterfield border. Ray: acreage on North Avenue, Romeo Plank, and 26 / 29 / 32 Mile.",
      landmarks:
        "New Haven in southern Lenox Township; Richmond on the northeast; Gratiot Avenue; I-94 access near New Haven. In Ray Township, Wolcott Mill Metropark and the mile-road grid. Anchorville is an unincorporated community in Ira Township, St. Clair County — not inside Lenox or Ray — so it is not treated as a Lenox neighborhood on this page.",
      disposal:
        "Township curbside programs have their own bulk rules. Confirm current set-out limits with Lenox Township or Ray Township. Barn contents, packed garages, items still inside, and construction debris are junk-hauler jobs. Hazardous farm chemicals stay off our truck.",
    },
    featuredServiceSlugs: [
      "furniture-removal",
      "appliance-removal",
      "garage-cleanout",
      "estate-cleanout",
      "property-cleanout",
      "construction-debris-removal",
    ],
    servicesHeading: "Rural lots, barns, and village-edge houses",
    servicesIntro:
      "Lenox and Ray pickups are quoted for [furniture removal](/furniture-removal), [appliance removal](/appliance-removal), [garage cleanouts](/garage-cleanout), [estate cleanouts](/estate-cleanout), and [construction debris](/construction-debris-removal) when it is mixed and non-hazardous.",
    extraSections: [
      {
        heading: "Lenox vs Ray vs New Haven — send the address",
        body: [
          "New Haven is a village inside Lenox Township and has its own page. If you live in the village, start there. If you live on a Lenox Township road outside the village, or in Ray Township, this page is the right one. We will still quote either address from photos.",
          "A long gravel drive and a second building are the two things that change a rural quote. Photos of the house, the garage or barn, and the driveway save a second trip. You approve the price before we load.",
        ],
      },
    ],
    cleanoutHeading: "Acreage, barns, and inherited houses",
    cleanoutBody: [
      "If a house, garage, or outbuilding needs more than a few bulky items removed, send photos of each area and the path to the truck. We quote by volume and access, and you approve the price before we load.",
      "We haul household junk, furniture, appliances, and non-hazardous debris. We do not take farm chemicals. We do not do repairs or deep cleaning.",
    ],
    midCtaTitle: "Need Junk Gone in Lenox or Ray Township?",
    midCtaDescription:
      "Send photos of the items and the path out. Junk Command will quote a Lenox or Ray Township pickup before we load.",
    nearbySlugs: [
      "new-haven",
      "richmond",
      "chesterfield",
      "new-baltimore",
      "armada",
    ],
    nearbyHeading: "County-line neighbors",
    mapHeading: "Lenox Township and Ray Township",
    faqs: [
      {
        question: "Do you serve both Lenox Township and Ray Township?",
        answer:
          "Yes. This page covers both. Include the township name and full address with your photos.",
      },
      {
        question: "Is New Haven on this page?",
        answer:
          "The Village of New Haven is inside Lenox Township and has its own [New Haven](/service-areas/new-haven) page. Township addresses outside the village stay here.",
      },
      {
        question: "How much does junk removal cost in Lenox or Ray Township?",
        answer:
          "Volume and access set the price. Curbside Command starts at $99. Full-service Command starts at $129. Rural drives and extra buildings are part of the photo quote.",
      },
      {
        question: "Are you the township trash hauler?",
        answer:
          "No. Junk Command is a junk removal company based in Port Huron. Confirm weekly trash and bulk rules with the township.",
      },
      {
        question: "How do I get a quote?",
        answer:
          "Use the free estimate form on this page or text photos to 810-242-0429.",
      },
    ],
    images: buildLocationImages(
      "Lenox Township",
      "northeastern Macomb County",
      "rural",
    ),
  },
];

export const COUNTY_LOCATIONS: LocationPage[] = [
  {
    slug: "st-clair-county",
    name: "St. Clair County",
    county: "St. Clair County",
    regionId: "county",
    isCounty: true,
    layout: "split",
    eyebrow: "Serving St. Clair County",
    metaTitle: "Junk Removal St. Clair County MI | Junk Command",
    metaDescription:
      "Junk Command provides junk removal across St. Clair County from Port Huron to Algonac and Yale. Furniture, appliances, and property cleanouts. Get a free estimate.",
    h1: "Junk Removal in St. Clair County, MI",
    heroIntro:
      "Junk Command is based in Port Huron and serves St. Clair County from the Lake Huron shoreline to western villages and lower river towns. We haul furniture, appliances, trash, and cleanout debris countywide.",
    localIntro: [
      "St. Clair County is our home map — city neighborhoods, Lake Huron homes, river towns, rural townships, western villages, farms, cottages, rentals, and commercial corridors.",
      "County routes connect Port Huron, Fort Gratiot, Clyde Township, Kimball Township, Marysville, St. Clair, Marine City, Algonac, Anchorville, Emmett, Capac, and Yale.",
      "This is a service-area page for the whole county, not a claim of extra offices. For a specific town, start with that city’s page — for example [Port Huron](/service-areas/port-huron) or [Marysville](/service-areas/marysville).",
    ],
    featuredServiceSlugs: [...SERVICE_PRESETS.urban],
    servicesIntro:
      "Countywide calls range from one appliance in Port Huron to a Kimball barn, a St. Clair estate, or an Algonac cottage. [Estate cleanouts](/estate-cleanout), [garage cleanouts](/garage-cleanout), and [furniture removal](/furniture-removal) cover most of the work.",
    cleanoutHeading: "More Than Just Junk Pickup",
    cleanoutBody: [
      "Every part of the county has different access: city alleys, lake cottages, riverfront drives, outbuildings, rural lanes, and older basement stairs.",
      "We help St. Clair County residents use one junk removal company instead of guessing who will serve each city, township, or village.",
    ],
    midCtaTitle: "Got Junk in St. Clair County?",
    midCtaDescription:
      "Send photos from anywhere in the county and Junk Command will confirm coverage and quote the load.",
    nearbySlugs: [
      "port-huron",
      "fort-gratiot",
      "marysville",
      "st-clair",
      "marine-city",
    ],
    faqs: migratedFaqs("St. Clair County"),
    images: buildLocationImages(
      "St. Clair County",
      "the Blue Water Area",
      "county",
    ),
  },
  {
    slug: "macomb-county",
    name: "Macomb County",
    county: "Macomb County",
    regionId: "county",
    isCounty: true,
    layout: "gallery",
    eyebrow: "Northern & eastern Macomb County",
    metaTitle:
      "Junk Removal in Macomb County, MI | Junk Command | From $99",
    metaDescription:
      "Veteran-owned junk removal in northern and eastern Macomb County: New Baltimore, Chesterfield, Richmond, Romeo, Armada, New Haven & more. Free photo estimate. 810-242-0429.",
    h1: "Junk Removal in Macomb County, Michigan",
    heroIntro:
      "Junk Command is a veteran-owned junk hauler based in Port Huron. We serve northern and eastern Macomb County on scheduled routes — New Baltimore, Chesterfield, Richmond, Romeo, Armada, New Haven, Lenox and Ray Townships, Memphis, Utica, Shelby Township, and Clinton Township.",
    introHeading: "A Port Huron crew on a Macomb route",
    localIntro: [
      "Macomb County is large. We do not claim a storefront in Mount Clemens or a franchise lot on Hall Road. We are a service-area business based in Port Huron. The realistic path is the northern and eastern towns we already drive: Anchor Bay and 23 Mile toward [New Baltimore](/service-areas/new-baltimore) and [Chesterfield](/service-areas/chesterfield); M-19 toward [Richmond](/service-areas/richmond), [Memphis](/service-areas/memphis), and [New Haven](/service-areas/new-haven); M-53 toward [Romeo](/service-areas/romeo), [Armada](/service-areas/armada), [Utica](/service-areas/utica), and [Shelby Township](/service-areas/shelby-township); and [Clinton Township](/service-areas/clinton-township) on the Hall Road / Gratiot side of the map.",
      "Southern Macomb — Warren, Sterling Heights, Mount Clemens, and much of Shelby’s south-county neighbors — is farther, denser, and dominated by national brands. We may still quote those addresses from photos when the job and the calendar fit. They do not have dedicated pages yet. This hub is the honest place to start.",
      "Drive time from Kimball / Smiths Creek is longer than a Port Huron neighborhood stop. Richmond and Memphis are the closer Macomb jobs. Clinton Township, Utica, and Shelby Township are western Macomb. We schedule them. We aim to offer same-day or next-day service whenever our schedule allows. Appointments are booked on a first-come, first-served basis. You send photos, we confirm a window, you approve the price before we load.",
      "Services are the same as the rest of the site: [furniture removal](/furniture-removal), [appliance removal](/appliance-removal), [garage cleanouts](/garage-cleanout), [property cleanouts](/property-cleanout), [estate cleanouts](/estate-cleanout), and [hot tub removal](/hot-tub-removal). Curbside Command starts at $99 when qualifying items are already outside. Full-service Command starts at $129 when we carry items out. Larger loads are quoted by truck volume. Stairs, long carries, HOA rules, and extra buildings change the number.",
      "Photo estimates work the same way in every town: text 810-242-0429 or use the free estimate form. Include the city or township name. Macomb mail sometimes says one place and the tax bill says another.",
    ],
    localContextHeading: "Towns we list, and towns we only cover from this hub",
    localContext: {
      municipality:
        "Macomb County, Michigan. Junk Command is not a Macomb County office — we are based in Port Huron and come to the property.",
      neighborhoods:
        "Dedicated pages: New Baltimore, Chesterfield, Richmond, Memphis, New Haven, Armada, Lenox & Ray Townships, Romeo, Utica, Shelby Township, Clinton Township. Covered from this hub without a dedicated page yet: Warren, Sterling Heights, Mount Clemens, Harrison Township, Macomb Township.",
      landmarks:
        "Corridors we actually drive: 23 Mile / M-29, Gratiot, I-94, M-19, M-53 / Van Dyke, Hall Road (M-59), Jefferson along Anchor Bay, County Line Road, 26 Mile and 32 Mile in the northern townships.",
      disposal:
        "Every city and township has its own trash and bulk program. We are not those haulers. Link from each town page to the municipal waste page when we have verified one (for example Chesterfield Township’s Garbage Collection page). Construction debris, estate contents, and items still inside are junk-hauler jobs.",
    },
    featuredServiceSlugs: [
      "furniture-removal",
      "appliance-removal",
      "garage-cleanout",
      "estate-cleanout",
      "hot-tub-removal",
      "property-cleanout",
    ],
    servicesHeading: "Countywide services, local access",
    servicesIntro:
      "Macomb County bookings use the same services as Port Huron: [furniture removal](/furniture-removal), [appliance removal](/appliance-removal), [garage cleanouts](/garage-cleanout), [estate cleanouts](/estate-cleanout), and [hot tub removal](/hot-tub-removal).",
    extraSections: [
      {
        heading: "What drives the price on a Macomb job",
        body: [
          "Volume of truck space is the main number. Access is the second: stairs, a third-floor condo, a long rural carry, or HOA staging. Distance from Port Huron is already built into how we schedule the route — it is not a surprise surcharge after you approve a photo quote. If a western Macomb job does not fit the calendar, we will say so before you wait.",
          "Curbside Command is for qualifying items already outside. Full-service is for items we carry out. A packed garage or whole house is quoted as a load, not as a stack of per-item stickers.",
        ],
      },
      {
        heading: "Senior downsizing, including Mount Clemens",
        body: [
          "Helping a parent downsize in northern or eastern Macomb County — or in Mount Clemens, which does not have its own page yet? Start with [senior downsizing](/senior-transition). Whole-house jobs after a death or listing are an [estate cleanout](/estate-cleanout). A locker that still holds overflow is a [storage unit cleanout](/storage-unit-cleanout).",
          "Families who live out of town can send walkthrough photos or a short video. Junk Command quotes from that, then coordinates access with a local relative, realtor, or facility staff. Pricing is quoted after we see the job. You approve the number before we load.",
        ],
      },
    ],
    cleanoutHeading: "HOA streets, lake homes, and rural lots",
    cleanoutBody: [
      "Chesterfield condos, New Baltimore waterfront streets, Richmond village lots, Romeo historic homes, Armada barns, and Shelby Township subdivisions are different access problems. Send photos of the items and the path to the truck.",
      "We haul what you want gone and leave the space broom-clean. We do not do repairs or deep cleaning.",
    ],
    midCtaTitle: "Need Junk Gone in Macomb County?",
    midCtaDescription:
      "Send photos and the city or township. Junk Command will confirm coverage and quote the load before we load.",
    nearbySlugs: [
      "chesterfield",
      "new-baltimore",
      "richmond",
      "new-haven",
      "armada",
      "romeo",
      "utica",
      "shelby-township",
      "clinton-township",
      "memphis",
      "lenox-township",
    ],
    nearbyHeading: "Macomb towns with their own pages",
    mapHeading: "Northern and eastern Macomb County",
    faqs: [
      {
        question: "Do you serve Warren or Sterling Heights?",
        answer:
          "Those cities do not have dedicated pages yet. Send the address and photos. We will confirm whether the job fits a western Macomb route. We do not pretend to rank in every southern Macomb map pack from a Port Huron base.",
      },
      {
        question: "How far will you come from Port Huron?",
        answer:
          "Northern and eastern Macomb (Richmond, Memphis, New Haven, Armada, Chesterfield, New Baltimore, Romeo) are regular scheduled stops. Utica, Shelby Township, and Clinton Township are farther west and scheduled when the calendar fits. We aim to offer same-day or next-day service whenever our schedule allows. Appointments are booked on a first-come, first-served basis.",
      },
      {
        question: "How much does junk removal cost in Macomb County?",
        answer:
          "Volume and access set the price. Curbside Command starts at $99. Full-service Command starts at $129. You approve the price before we load.",
      },
      {
        question: "Are you a Macomb County franchise?",
        answer:
          "No. Junk Command is a veteran-owned crew based in Port Huron. The truck comes to your property.",
      },
      {
        question: "How do I get a quote?",
        answer:
          "Use the free estimate form on this page or text photos to 810-242-0429. Include the city or township name.",
      },
    ],
    images: buildLocationImages(
      "Macomb County",
      "northeastern Macomb communities",
      "county",
    ),
  },
];
