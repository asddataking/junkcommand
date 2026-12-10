import type { LocationPage } from "@/data/locations/types";
import { buildLocationImages } from "@/data/locations/images";

const FEATURED = [
  "furniture-removal",
  "appliance-removal",
  "garage-cleanout",
  "estate-cleanout",
  "hot-tub-removal",
  "property-cleanout",
] as const;

/**
 * New Haven, Utica, Shelby Township, and Rochester Hills.
 * Local facts are limited to verified public sources. Drive times are not quoted
 * as Maps measurements; we describe these as scheduled service-area stops from Port Huron.
 */
export const MACOMB_OAKLAND_LOCATIONS: LocationPage[] = [
  {
    slug: "new-haven",
    name: "New Haven",
    county: "Macomb County",
    regionId: "north-macomb",
    layout: "editorial",
    eyebrow: "Village in Lenox Township",
    metaTitle: "Junk Removal New Haven, MI | Macomb County | Junk Command",
    metaDescription:
      "Junk removal in New Haven, Macomb County — village lots, Lenox Township barns, and garage cleanouts. Text photos for a price you approve first. 810-242-0429.",
    h1: "Junk Removal in New Haven, Michigan",
    heroIntro:
      "Junk Command provides junk removal in the Village of New Haven, inside Lenox Township in eastern Macomb County. Send photos of furniture, appliances, garage overflow, or a barn pile. You approve the price before we load.",
    introHeading: "A village stop on the M-19 / I-94 map",
    localIntro: [
      "New Haven is a village in Lenox Township, Macomb County — not a Port Huron neighborhood and not a Detroit franchise zone. The village sits in eastern Macomb County. Highway M-19 runs along the east side of town, about a mile and a half south to I-94 Exit 247 and about seven miles northeast to [Richmond](/service-areas/richmond). Wikipedia places New Haven about 26 miles southwest of Port Huron. We schedule it with Richmond, Memphis, and Lenox Township as a Macomb route. We aim to offer same-day or next-day service whenever our schedule allows. Appointments are booked on a first-come, first-served basis.",
      "The village was incorporated in 1869. It remains the largest incorporated place in Lenox Township. Downtown and neighborhood streets sit around Main Street (village offices are at 57775 Main Street, ZIP 48048). A few minutes out, lots open into Lenox Township acreage, outbuildings, and rural drives. That mix is the job: a tight village stair one visit, a pole barn the next. Tell us which you have when you send photos.",
      "Junk Command is based in Port Huron. There is no New Haven storefront. Typical loads are household furniture, mattresses, refrigerators, washers, boxed clutter, and garage or barn overflow. [Furniture removal](/furniture-removal) and [appliance removal](/appliance-removal) usually share one visit. A packed stall is a [garage cleanout](/garage-cleanout). A whole house or rental is a [property cleanout](/property-cleanout) or [estate cleanout](/estate-cleanout). A spa is [hot tub removal](/hot-tub-removal).",
      "Pricing is the same published model as the rest of the site: Curbside Command starts at $99 when qualifying items are already outside, full-service Command starts at $129 when we carry items out, and larger loads are quoted by truck volume. You approve the number before we load. Nearby pages include [Lenox & Ray Township](/service-areas/lenox-township), [Richmond](/service-areas/richmond), [Memphis](/service-areas/memphis), and [Chesterfield](/service-areas/chesterfield).",
    ],
    localContextHeading: "Village, township, and the county line",
    localContext: {
      municipality:
        "Village of New Haven, in Lenox Township, Macomb County, Michigan. ZIP 48048. Village offices: 57775 Main Street (newhavenmi.org).",
      neighborhoods:
        "Compact village streets around Main Street, with Lenox Township acreage and outbuildings just outside the village limits. Include the full address so we know whether the stop is in the village or the surrounding township.",
      landmarks:
        "M-19 on the east side of the village, I-94 Exit 247 about 1.5 miles south, and Richmond about 7 miles northeast on M-19. New Haven is about 26 miles southwest of Port Huron.",
      disposal:
        "Village and township curbside programs have their own bulk rules. Confirm current set-out limits with the Village of New Haven or Lenox Township. Items still inside, garage or barn cleanouts, appliances, and hot tubs are the jobs Junk Command quotes from photos — we are not the municipal trash hauler.",
    },
    featuredServiceSlugs: [...FEATURED],
    servicesHeading: "What we haul in New Haven",
    servicesIntro:
      "New Haven pickups are quoted for [furniture removal](/furniture-removal), [appliance removal](/appliance-removal), [garage cleanouts](/garage-cleanout), [property cleanouts](/property-cleanout), and [hot tub removal](/hot-tub-removal).",
    extraSections: [
      {
        heading: "Barns, garages, and village lots on the same route",
        body: [
          "A Main Street house with a narrow driveway and a Lenox Township barn on Gratiot are both New Haven-area work, but they are not the same load. Village parking, older stairs, and a long gravel carry are the three things photos should show. We quote by volume and access. We do not leave a messy pile on Main Street, and we do not treat a barn as a curbside bag.",
          "We schedule New Haven with Richmond and Memphis when the calendar allows a Macomb day. That is a route pattern, not a promise that we sit in the village. Send photos and the address. We will tell you how the job fits.",
        ],
      },
    ],
    cleanoutHeading: "Village house and township outbuilding cleanouts",
    cleanoutBody: [
      "If a house, garage, or outbuilding needs more than a few bulky items removed, send photos of each area and the path to the truck. We quote by volume and access, and you approve the price before we load.",
      "We haul what you want gone and leave the space broom-clean. We do not do repairs or deep cleaning.",
    ],
    midCtaTitle: "Need Junk Gone in New Haven?",
    midCtaDescription:
      "Send photos of the items and the path out. Junk Command will quote a New Haven pickup before we load.",
    nearbySlugs: [
      "lenox-township",
      "richmond",
      "memphis",
      "chesterfield",
      "new-baltimore",
    ],
    nearbyHeading: "Towns we run with New Haven",
    mapHeading: "New Haven on the Macomb map",
    faqs: [
      {
        question: "Is New Haven in Macomb County or St. Clair County?",
        answer:
          "The Village of New Haven is in Lenox Township, Macomb County. Include the full address with your photos so we can plan the stop.",
      },
      {
        question: "Do you serve Lenox Township addresses outside the village?",
        answer:
          "Yes. Village and surrounding township lots are both on this Macomb route. The combined [Lenox & Ray Township](/service-areas/lenox-township) page covers acreage and Ray Township. Send the address either way.",
      },
      {
        question: "How much does junk removal cost in New Haven?",
        answer:
          "Volume and access set the price. Curbside Command starts at $99. Full-service Command starts at $129. You approve the price before we load.",
      },
      {
        question: "Are you the village trash hauler?",
        answer:
          "No. Junk Command is a junk removal company based in Port Huron. We haul furniture, appliances, garage and barn cleanouts, and piles that will not fit a regular bulk set-out. Confirm weekly trash rules with the village.",
      },
      {
        question: "How do I get a quote?",
        answer:
          "Use the free estimate form on this page or text photos to 810-242-0429. Include parking or driveway notes if the lot is tight.",
      },
    ],
    images: buildLocationImages(
      "New Haven",
      "eastern Macomb County",
      "village",
    ),
  },
  {
    slug: "utica",
    name: "Utica",
    county: "Macomb County",
    regionId: "north-macomb",
    layout: "split",
    eyebrow: "City of Utica · Macomb County",
    metaTitle: "Junk Removal Utica, MI | Free Photo Quote | Junk Command",
    metaDescription:
      "Junk removal in Utica, Macomb County. Furniture, appliances, garage and condo cleanouts along M-59 and M-53. Text photos for a price you approve. 810-242-0429.",
    h1: "Junk Removal in Utica, Michigan",
    heroIntro:
      "Junk Command provides junk removal in the City of Utica, a compact Macomb County city on the Clinton River at M-53 and M-59. Send photos. You approve the price before we load.",
    introHeading: "A small city at M-53 and M-59",
    localIntro: [
      "Utica is a city in western Macomb County — about 1.78 square miles, with 5,245 residents as of the 2020 census. It is bordered to the south by Sterling Heights and to the north by [Shelby Township](/service-areas/shelby-township). M-53 crosses the east side of the city; M-59 (Hall Road) runs along the southern border. The Clinton River passes through the center of town. City offices are at 7550 Auburn Road, ZIP 48317 (cityofutica.org).",
      "Because the city is small, a Utica address can sit next to a much larger Shelby Township or Sterling Heights lot. Include the city or township name with your photos. Downtown blocks, older homes, and the river corridor have different parking and carry paths than a subdivision garage off Hall Road. We plan the truck from those details, not from a swapped city name on a template.",
      "Junk Command is based in Port Huron. Utica is farther west than [Richmond](/service-areas/richmond) or [New Haven](/service-areas/new-haven). We schedule it as a western Macomb stop with Shelby Township and [Clinton Township](/service-areas/clinton-township). We aim to offer same-day or next-day service whenever our schedule allows. Appointments are booked on a first-come, first-served basis. There is no Utica office. The crew comes to the property.",
      "Typical jobs are sofas and mattresses from a move, a refrigerator the delivery crew left in the kitchen, a packed garage, or a rental that has to be empty. [Furniture removal](/furniture-removal) and [appliance removal](/appliance-removal) share a visit when they can. Larger jobs are a [garage cleanout](/garage-cleanout), [property cleanout](/property-cleanout), or [estate cleanout](/estate-cleanout). Heritage Park (Van Dyke, just south of M-59) is a useful landmark for describing a southern Utica address — it is not a claim that we work in the park.",
      "Pricing is the published sitewide model: curbside from $99, full-service from $129, larger loads by truck volume, approved before we load. Nearby pages include [Shelby Township](/service-areas/shelby-township), [Rochester Hills](/service-areas/rochester-hills) across Dequindre in Oakland County, and [Romeo](/service-areas/romeo) up M-53.",
    ],
    localContextHeading: "Clinton River, Hall Road, and Van Dyke",
    localContext: {
      municipality:
        "City of Utica, Macomb County, Michigan. City offices at 7550 Auburn Road, Utica, MI 48317 (cityofutica.org). 2020 census population 5,245.",
      neighborhoods:
        "A compact downtown and older residential streets along the Clinton River, with Hall Road (M-59) on the south edge and M-53 on the east. Tell us if the address is in the City of Utica or in neighboring Shelby Township or Sterling Heights.",
      landmarks:
        "Clinton River through the center of the city; M-53 and M-59; Heritage Park on Van Dyke just south of M-59 (city park with a canoe launch). Downtown Detroit is about 21 miles south.",
      disposal:
        "City curbside trash and bulk rules are set by Utica and its hauler, not by Junk Command. Confirm current set-out rules with the city. Furniture still inside, appliances, garage cleanouts, and piles larger than a regular bulk item are junk-hauler jobs we quote from photos.",
    },
    featuredServiceSlugs: [...FEATURED],
    servicesHeading: "Utica furniture, appliances, and cleanouts",
    servicesIntro:
      "Utica bookings are quoted for [furniture removal](/furniture-removal), [appliance removal](/appliance-removal), [garage cleanouts](/garage-cleanout), [property cleanouts](/property-cleanout), and [hot tub removal](/hot-tub-removal).",
    extraSections: [
      {
        heading: "Small city, big-suburb access questions",
        body: [
          "Utica’s land area is small, so HOA loading rules, tight downtown parking, and a long walk from a river-side house to where a trailer can sit all show up. A condo or upper-floor unit needs the floor, elevator or stairs, and any building rules in the photo request. We stage neatly. We do not promise to occupy a loading zone that the building does not allow.",
          "Sterling Heights and southern Shelby Township sit on the same map but are different municipalities. If your mail says Utica and the township is Shelby, say so. We will still quote the address. Dedicated Sterling Heights and Warren pages are not on this site yet; those jobs, when we take them, are covered from the [Macomb County](/service-areas/macomb-county) hub.",
        ],
      },
    ],
    cleanoutHeading: "Move-outs, rentals, and packed garages",
    cleanoutBody: [
      "If a house, rental, or garage needs more than a few bulky items removed, send photos of each area and the path to the truck. We quote by volume and access, and you approve the price before we load.",
      "We haul what you want gone and leave the space broom-clean. We do not do repairs or deep cleaning.",
    ],
    midCtaTitle: "Need Junk Gone in Utica?",
    midCtaDescription:
      "Send photos of the items and the path out. Junk Command will quote a Utica pickup before we load.",
    nearbySlugs: [
      "shelby-township",
      "clinton-township",
      "rochester-hills",
      "romeo",
      "macomb-county",
    ],
    nearbyHeading: "Macomb and Oakland neighbors",
    mapHeading: "Junk removal in the City of Utica",
    faqs: [
      {
        question: "Is Utica in Macomb County?",
        answer:
          "Yes. The City of Utica is in western Macomb County, bordered by Shelby Township and Sterling Heights. Include the full address so we do not confuse it with neighboring townships.",
      },
      {
        question: "Do you serve Shelby Township from this page?",
        answer:
          "Shelby Township has its own page. If the address is in Shelby Charter Township, use [Shelby Township junk removal](/service-areas/shelby-township). We will still quote either address from photos.",
      },
      {
        question: "How much does junk removal cost in Utica?",
        answer:
          "Volume and access set the price. Curbside Command starts at $99. Full-service Command starts at $129. You approve the price before we load.",
      },
      {
        question: "Are you based in Utica?",
        answer:
          "No. Junk Command is based in Port Huron and serves Utica as a scheduled western Macomb stop. There is no Utica storefront.",
      },
      {
        question: "How do I get a quote?",
        answer:
          "Use the free estimate form on this page or text photos to 810-242-0429.",
      },
    ],
    images: buildLocationImages("Utica", "western Macomb County", "urban"),
  },
  {
    slug: "shelby-township",
    name: "Shelby Township",
    county: "Macomb County",
    regionId: "north-macomb",
    layout: "gallery",
    eyebrow: "Shelby Charter Township",
    metaTitle:
      "Junk Removal Shelby Township, MI | Macomb County | Junk Command",
    metaDescription:
      "Junk removal in Shelby Township, Macomb County. Hall Road (M-59), M-53, furniture, appliances, and garage cleanouts. Free photo estimate. 810-242-0429.",
    h1: "Junk Removal in Shelby Township, Michigan",
    heroIntro:
      "Junk Command provides junk removal in Shelby Charter Township, Macomb County — along M-53 (Van Dyke) and Hall Road (M-59). Send photos. You approve the price before we load.",
    introHeading: "Western Macomb along Van Dyke and Hall Road",
    localIntro: [
      "Shelby Charter Township is in western Macomb County. Township offices are at 52700 Van Dyke Avenue, Shelby Township, MI 48316 (shelbytwp.org). Primary street ZIPs are 48315, 48316, and 48317. The township is bordered to the west by Rochester and [Rochester Hills](/service-areas/rochester-hills) in Oakland County (Dequindre Road), and to the south by the City of [Utica](/service-areas/utica) and Sterling Heights.",
      "Two state highways carry most of the traffic we care about for truck access. M-53 — Van Dyke Avenue / the Van Dyke Expressway — runs north–south through the township. M-59 is Hall Road, the east–west connector; in Utica it is a surface road, then a freeway toward Pontiac. 22 Mile, 23 Mile, 24 Mile, 25 Mile, and 26 Mile are the mile-road grid people use when they describe a subdivision. River Bends Park (5700 22 Mile Road) sits in the township and is a useful landmark for a southern address. We do not work in the park; we use it to find your street.",
      "This is farther from our Port Huron base than [Richmond](/service-areas/richmond) or [New Baltimore](/service-areas/new-baltimore). We schedule Shelby Township as a western Macomb route with Utica and Clinton Township. There is no Shelby storefront. We aim to offer same-day or next-day service whenever our schedule allows. Appointments are booked on a first-come, first-served basis.",
      "Jobs here look like suburban Macomb: attached garages, HOA streets, condo loading rules, a refrigerator the big-box delivery left in the kitchen, and estate contents in a house that has to be empty for a sale. [Furniture removal](/furniture-removal) and [appliance removal](/appliance-removal) share a visit. A packed stall is a [garage cleanout](/garage-cleanout). A whole house is a [property cleanout](/property-cleanout) or [estate cleanout](/estate-cleanout).",
      "Pricing is the published model: curbside from $99, full-service from $129, larger loads by volume, approved before we load. Nearby pages include [Utica](/service-areas/utica), [Clinton Township](/service-areas/clinton-township), [Romeo](/service-areas/romeo) up M-53, and the [Macomb County](/service-areas/macomb-county) hub.",
    ],
    localContextHeading: "M-53, Hall Road, and the Oakland line",
    localContext: {
      municipality:
        "Shelby Charter Township (Charter Township of Shelby), Macomb County. Offices at 52700 Van Dyke Ave, Shelby Township, MI 48316 (shelbytwp.org). ZIPs 48315, 48316, 48317.",
      neighborhoods:
        "Subdivision and condo streets on the mile-road grid (22 Mile through 26 Mile), commercial stretches on Hall Road (M-59) and Van Dyke (M-53), and the western edge along Dequindre Road at the Oakland County line.",
      landmarks:
        "M-53 (Van Dyke Expressway), M-59 (Hall Road), River Bends Park at 5700 22 Mile Road, and the Dequindre Road border with Rochester Hills. Schoenherr Road between 23 Mile and 26 Mile is a north–south local corridor.",
      disposal:
        "Township roads are under the Macomb County Department of Roads; trash and bulk pickup are a separate municipal or contracted hauler program. Confirm current bulk rules with the township. Items still inside, garage and estate cleanouts, and piles larger than a regular bulk set-out are junk-hauler work Junk Command quotes from photos.",
    },
    featuredServiceSlugs: [...FEATURED],
    servicesHeading: "What Shelby Township customers book",
    servicesIntro:
      "Shelby Township pickups are quoted for [furniture removal](/furniture-removal), [appliance removal](/appliance-removal), [garage cleanouts](/garage-cleanout), [property cleanouts](/property-cleanout), and [hot tub removal](/hot-tub-removal).",
    extraSections: [
      {
        heading: "HOA streets, condos, and a long drive from Port Huron",
        body: [
          "Many Shelby streets are association-managed. If there is a loading zone, a gate code, or a rule against leaving a pile at the curb, put that in the estimate request. We stage neatly and work from photos so the quote matches the carry — stairs, a long driveway, or a third-floor condo.",
          "Shelby Township is a large, busy community. We are honest about geography: a Port Huron–based crew is a scheduled service-area visit, not a local shop on Van Dyke. If you need a franchise that sits in southern Macomb, say so and we will still quote if the job fits our route. If it does not, we will tell you before you wait on a window we cannot keep.",
        ],
      },
    ],
    cleanoutHeading: "Garage, condo, and whole-house cleanouts",
    cleanoutBody: [
      "If a house, condo, or garage needs more than a few bulky items removed, send photos of each area and the path to the truck. We quote by volume and access, and you approve the price before we load.",
      "We haul what you want gone and leave the space broom-clean. We do not do repairs or deep cleaning.",
    ],
    midCtaTitle: "Need Junk Gone in Shelby Township?",
    midCtaDescription:
      "Send photos of the items and the path out. Junk Command will quote a Shelby Township pickup before we load.",
    nearbySlugs: [
      "utica",
      "rochester-hills",
      "romeo",
      "clinton-township",
      "macomb-county",
    ],
    nearbyHeading: "Next towns on the western map",
    mapHeading: "Shelby Charter Township coverage",
    faqs: [
      {
        question: "Is Shelby Township in Macomb County or Oakland County?",
        answer:
          "Shelby Charter Township is in Macomb County. Rochester Hills, across Dequindre Road, is in Oakland County and has its own page.",
      },
      {
        question: "Do you serve Utica from this page?",
        answer:
          "The City of Utica is a separate municipality on Shelby’s south edge. Use the [Utica junk removal](/service-areas/utica) page if that is the address. We quote either town from photos.",
      },
      {
        question: "How much does junk removal cost in Shelby Township?",
        answer:
          "Volume and access set the price. Curbside Command starts at $99. Full-service Command starts at $129. You approve the price before we load.",
      },
      {
        question: "Do you serve Warren or Sterling Heights?",
        answer:
          "Those cities do not have dedicated pages yet. We cover them from the [Macomb County](/service-areas/macomb-county) hub when the address and schedule fit. Send the address and photos and we will confirm.",
      },
      {
        question: "How do I get a quote?",
        answer:
          "Use the free estimate form on this page or text photos to 810-242-0429. Include HOA or gate notes if they apply.",
      },
    ],
    images: buildLocationImages(
      "Shelby Township",
      "western Macomb County",
      "urban",
    ),
  },
  {
    slug: "rochester-hills",
    name: "Rochester Hills",
    county: "Oakland County",
    regionId: "oakland",
    layout: "editorial",
    eyebrow: "Oakland County · not Macomb",
    metaTitle:
      "Junk Removal Rochester Hills, MI | Oakland County | Junk Command",
    metaDescription:
      "Junk removal in Rochester Hills, Oakland County. Furniture, appliances, and garage cleanouts west of Dequindre. Free photo estimate. Call 810-242-0429.",
    h1: "Junk Removal in Rochester Hills, Michigan",
    heroIntro:
      "Junk Command provides junk removal in Rochester Hills, a city in Oakland County — not Macomb County. Send photos of furniture, appliances, or a garage cleanout. You approve the price before we load.",
    introHeading: "Oakland County, west of the Macomb line",
    localIntro: [
      "Rochester Hills is a city in Oakland County, Michigan. It incorporated in 1984 from Avon Township. City offices are at 1000 Rochester Hills Drive (rochesterhills.org). ZIP codes serving the city include 48306, 48307, and 48309. The city is bordered to the north by Oakland Charter Township along Dutton Road, to the south by Troy along South Boulevard, to the east by [Shelby Township](/service-areas/shelby-township) in Macomb County along Dequindre Road, to the west by Auburn Hills along part of Adams Road, and in part by the City of Rochester on the east.",
      "That Dequindre line matters. A Shelby Township address is Macomb County. A Rochester Hills address is Oakland County. We serve both as scheduled western stops from Port Huron, but they are different pages and different municipalities. Paint Creek flows southeast through Rochester Hills toward the Clinton River in Rochester. Tienken Road, Avon Road, Walton Boulevard, Rochester Road, Livernois, and Adams Road are the local names people use when they describe parking.",
      "This is farther west than our St. Clair County core and farther than northern Macomb towns like [Richmond](/service-areas/richmond). We are a Port Huron–based service-area crew. There is no Rochester Hills office. We aim to offer same-day or next-day service whenever our schedule allows. Appointments are booked on a first-come, first-served basis. Western jobs are often grouped with Shelby Township and Utica.",
      "Typical jobs are household furniture, mattresses, appliances, HOA-street garage overflow, and estate contents in a house that has to be empty. [Furniture removal](/furniture-removal) and [appliance removal](/appliance-removal) share a visit. A packed garage is a [garage cleanout](/garage-cleanout). A whole house is a [property cleanout](/property-cleanout) or [estate cleanout](/estate-cleanout). A backyard spa is [hot tub removal](/hot-tub-removal).",
      "Pricing is the published model: curbside from $99, full-service from $129, larger loads by truck volume, approved before we load. Nearby indexed pages include [Shelby Township](/service-areas/shelby-township), [Utica](/service-areas/utica), and [Romeo](/service-areas/romeo).",
    ],
    localContextHeading: "Dequindre, Paint Creek, and Avon Township history",
    localContext: {
      municipality:
        "City of Rochester Hills, Oakland County, Michigan (incorporated 1984 from Avon Township). City offices: 1000 Rochester Hills Drive (rochesterhills.org). ZIPs 48306, 48307, 48309.",
      neighborhoods:
        "Residential streets on rolling terrain between Dutton Road (north), South Boulevard (south), Dequindre Road (east, Macomb County line), and Adams Road (west toward Auburn Hills). The City of Rochester sits on part of the eastern edge.",
      landmarks:
        "Paint Creek and the Paint Creek Trail (Tienken Road trailhead between Livernois and Rochester Roads), Avon Road, Walton Boulevard, Rochester Road, and the Clinton River corridor toward downtown Rochester.",
      disposal:
        "Rochester Hills sets its own trash and bulk rules with its contracted hauler. Confirm current set-out limits with the city. Items still inside, garage and estate cleanouts, appliances, and hot tubs are junk-hauler jobs. Junk Command is not the city sanitation department.",
    },
    featuredServiceSlugs: [...FEATURED],
    servicesHeading: "Oakland County pickups we quote from photos",
    servicesIntro:
      "Rochester Hills bookings are quoted for [furniture removal](/furniture-removal), [appliance removal](/appliance-removal), [garage cleanouts](/garage-cleanout), [property cleanouts](/property-cleanout), and [hot tub removal](/hot-tub-removal).",
    extraSections: [
      {
        heading: "Honest geography from a Port Huron crew",
        body: [
          "Rochester Hills is a northern Detroit suburb in Oakland County, about 25 miles north of downtown Detroit. Our base is Port Huron. That drive is real. We already run western Macomb (Shelby, Utica, Clinton Township) and will add a Rochester Hills stop when the photos and the calendar fit. We will not pretend this is a five-minute neighborhood hop.",
          "If a franchise closer to Auburn Hills or Troy is a better fit for your timeline, say so. If you want a veteran-owned crew and a photo-confirmed price, send the address. HOA rules, a long downhill driveway, or a tight garage on a rolling lot are the details that change the quote.",
        ],
      },
    ],
    cleanoutHeading: "Garages, estates, and HOA cleanouts",
    cleanoutBody: [
      "If a house, condo, or garage needs more than a few bulky items removed, send photos of each area and the path to the truck. We quote by volume and access, and you approve the price before we load.",
      "We haul what you want gone and leave the space broom-clean. We do not do repairs or deep cleaning.",
    ],
    midCtaTitle: "Need Junk Gone in Rochester Hills?",
    midCtaDescription:
      "Send photos of the items and the path out. Junk Command will quote a Rochester Hills pickup before we load.",
    nearbySlugs: [
      "shelby-township",
      "utica",
      "romeo",
      "clinton-township",
      "macomb-county",
    ],
    nearbyHeading: "Macomb neighbors east of Dequindre",
    mapHeading: "Rochester Hills, Oakland County",
    faqs: [
      {
        question: "Is Rochester Hills in Macomb County?",
        answer:
          "No. Rochester Hills is in Oakland County. Shelby Township, across Dequindre Road, is in Macomb County.",
      },
      {
        question: "Do you serve the City of Rochester as well?",
        answer:
          "Tell us the full address. Rochester and Rochester Hills are separate cities. We confirm coverage from the address and the photos.",
      },
      {
        question: "How much does junk removal cost in Rochester Hills?",
        answer:
          "Volume and access set the price. Curbside Command starts at $99. Full-service Command starts at $129. You approve the price before we load.",
      },
      {
        question: "Are you based in Rochester Hills?",
        answer:
          "No. Junk Command is based in Port Huron. Rochester Hills is a scheduled western service-area stop, not a local office.",
      },
      {
        question: "How do I get a quote?",
        answer:
          "Use the free estimate form on this page or text photos to 810-242-0429. Include HOA or driveway notes if they apply.",
      },
    ],
    images: buildLocationImages(
      "Rochester Hills",
      "Oakland County",
      "urban",
    ),
  },
];
