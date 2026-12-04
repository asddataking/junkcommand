import type { LocationPage } from "@/data/locations/types";
import {
  SERVICE_PRESETS,
  buildLocationImages,
} from "@/data/locations/images";

export const NORTH_MACOMB_LOCATIONS: LocationPage[] = [
  {
    slug: "memphis",
    name: "Memphis",
    county: "Macomb / St. Clair County",
    regionId: "north-macomb",
    layout: "gallery",
    eyebrow: "Serving Memphis",
    metaTitle: "Junk Removal in Memphis, MI | Junk Command",
    metaDescription:
      "Junk removal in Memphis, on the Macomb–St. Clair County line. Furniture, appliances, garage and property cleanouts, and hot tub removal. Send photos for a free estimate.",
    h1: "Junk Removal in Memphis, MI",
    heroIntro:
      "Junk Command provides junk removal in Memphis, a border city on the Macomb and St. Clair County line. Send photos of the furniture, appliances, garage items, or hot tub you need hauled. You approve the price before we load.",
    localIntro: [
      "Memphis sits on the Macomb and St. Clair County line, along M-19 north of [Richmond](/service-areas/richmond). Village streets and nearby rural roads are both part of the same small city, so a driveway, barn, or older stairway is useful to mention when you send photos.",
      "Junk Command is based in Port Huron and serves Memphis as a scheduled service-area stop, not a local storefront. We haul household furniture, mattresses, appliances, boxed clutter, and garage or outbuilding overflow. [Furniture removal](/furniture-removal) and [appliance removal](/appliance-removal) can usually share one visit. Larger jobs are a [garage cleanout](/garage-cleanout), [property cleanout](/property-cleanout), or [estate cleanout](/estate-cleanout). A spa is [hot tub removal](/hot-tub-removal).",
      "Pricing is the same published model as the rest of the site: Curbside Command starts at $99 when qualifying items are already outside, full-service Command starts at $129 when we carry items out, and larger loads are quoted by truck volume. You approve the number before we load. Nearby indexed pages include [Richmond](/service-areas/richmond), [Marysville](/service-areas/marysville), and [Port Huron](/service-areas/port-huron).",
    ],
    localContext: {
      municipality:
        "City of Memphis, on the Macomb and St. Clair County line in Michigan, along M-19 north of Richmond.",
      neighborhoods:
        "Village streets and nearby rural properties. Tell us about a long driveway, an outbuilding, or tight stairs when you send photos.",
      landmarks:
        "Memphis is commonly described by the county line and the M-19 corridor toward Richmond. If a road or cross street helps us find the property, include it with the photos.",
      disposal:
        "City or township curbside programs have their own bulk rules. Items still inside, garage or outbuilding cleanouts, appliances, and hot tubs are the jobs Junk Command quotes from photos.",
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
      "Memphis pickups are quoted for [furniture removal](/furniture-removal), [appliance removal](/appliance-removal), [garage cleanouts](/garage-cleanout), [property cleanouts](/property-cleanout), and [hot tub removal](/hot-tub-removal).",
    cleanoutHeading: "Garage, Outbuilding, and Property Cleanouts",
    cleanoutBody: [
      "If a house, garage, or outbuilding needs more than a few bulky items removed, send photos of each area and the path to the truck. We quote by volume and access, and you approve the price before we load.",
      "We haul what you want gone and leave the space broom-clean. We do not do repairs or deep cleaning.",
    ],
    midCtaTitle: "Need Junk Gone in Memphis?",
    midCtaDescription:
      "Send photos of the items and the path out. Junk Command will quote a Memphis pickup before we load.",
    nearbySlugs: ["richmond", "marysville", "st-clair", "port-huron", "romeo"],
    faqs: [
      {
        question: "Do you serve both the Macomb and St. Clair sides of Memphis?",
        answer:
          "Yes. Memphis is one service area for us. Include the address with your photos so we can plan the visit.",
      },
      {
        question: "How much does junk removal cost in Memphis?",
        answer:
          "Volume and access set the price. Curbside Command starts at $99. Full-service Command starts at $129. You approve the price before we load.",
      },
      {
        question: "Can you clear a house and an outbuilding in the same visit?",
        answer:
          "Often, when the contents are household junk, furniture, appliances, and non-hazardous debris. Send photos of each area and we will tell you if it looks like more than one load.",
      },
      {
        question: "Do I have to move items to the curb first?",
        answer:
          "No. If items are safely accessible, we remove them from the home, garage, or outbuilding.",
      },
      {
        question: "How do I get a quote?",
        answer:
          "Use the free estimate form on this page or text photos to 810-242-0429.",
      },
    ],
    images: buildLocationImages(
      "Memphis",
      "the Macomb–St. Clair border",
      "village",
    ),
  },
  {
    slug: "richmond",
    name: "Richmond",
    county: "Macomb / St. Clair County",
    regionId: "north-macomb",
    layout: "editorial",
    eyebrow: "Serving Richmond",
    metaTitle: "Junk Removal in Richmond, MI | Junk Command",
    metaDescription:
      "Junk removal in Richmond, on the Macomb and St. Clair County line. Furniture, appliances, garage and property cleanouts, and hot tub removal. Send photos for a free estimate.",
    h1: "Junk Removal in Richmond, MI",
    heroIntro:
      "Junk Command provides junk removal in Richmond, a city that sits mostly in Macomb County with a small portion in St. Clair County. Send photos of the furniture, appliances, garage items, or hot tub you need hauled. You approve the price before we load.",
    localIntro: [
      "Richmond is on the Macomb and St. Clair County line, along M-19 (Main Street) and the Gratiot Avenue corridor, south of [Memphis](/service-areas/memphis). The city has a compact downtown, nearby neighborhoods, and rural roads toward the county line, so parking or a long carry is useful to mention with your photos.",
      "Junk Command is based in Port Huron and serves Richmond as a scheduled service-area stop, not a local storefront. We haul household furniture, mattresses, appliances, boxed clutter, and garage overflow. [Furniture removal](/furniture-removal) and [appliance removal](/appliance-removal) can usually share one visit. Larger jobs are a [garage cleanout](/garage-cleanout), [property cleanout](/property-cleanout), or [estate cleanout](/estate-cleanout). A spa is [hot tub removal](/hot-tub-removal).",
      "Pricing is the same published model as the rest of the site: Curbside Command starts at $99 when qualifying items are already outside, full-service Command starts at $129 when we carry items out, and larger loads are quoted by truck volume. You approve the number before we load. Nearby indexed pages include [Memphis](/service-areas/memphis), [New Baltimore](/service-areas/new-baltimore), [Marysville](/service-areas/marysville), and [Port Huron](/service-areas/port-huron).",
    ],
    localContext: {
      municipality:
        "City of Richmond, mostly in Macomb County with a small portion in St. Clair County, along M-19 (Main Street) and Gratiot Avenue.",
      neighborhoods:
        "Downtown streets, nearby neighborhoods, and rural roads toward the county line. Tell us about parking or a long carry when you send photos.",
      landmarks:
        "Richmond is commonly described by Main Street (M-19), Gratiot Avenue, and the Macomb–St. Clair county line. If a road or cross street helps us find the property, include it with the photos.",
      disposal:
        "City curbside programs have their own bulk rules. Items still inside, garage or property cleanouts, appliances, and hot tubs are the jobs Junk Command quotes from photos.",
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
      "Richmond pickups are quoted for [furniture removal](/furniture-removal), [appliance removal](/appliance-removal), [garage cleanouts](/garage-cleanout), [property cleanouts](/property-cleanout), and [hot tub removal](/hot-tub-removal).",
    cleanoutHeading: "Property, Rental, and Garage Cleanouts",
    cleanoutBody: [
      "If a house, rental, or garage needs more than a few bulky items removed, send photos of each area and the path to the truck. We quote by volume and access, and you approve the price before we load.",
      "We haul what you want gone and leave the space broom-clean. We do not do repairs or deep cleaning.",
    ],
    midCtaTitle: "Need Junk Gone in Richmond?",
    midCtaDescription:
      "Send photos of the items and the path out. Junk Command will quote a Richmond pickup before we load.",
    nearbySlugs: [
      "memphis",
      "new-baltimore",
      "marysville",
      "st-clair",
      "romeo",
      "port-huron",
    ],
    faqs: [
      {
        question: "Do you serve both the Macomb and St. Clair parts of Richmond?",
        answer:
          "Yes. Richmond is one service area for us. Include the address with your photos so we can plan the visit.",
      },
      {
        question: "How much does junk removal cost in Richmond?",
        answer:
          "Volume and access set the price. Curbside Command starts at $99. Full-service Command starts at $129. You approve the price before we load.",
      },
      {
        question: "Can you help with a rental or house cleanout?",
        answer:
          "Yes. Send photos of the rooms and any garage or leftover items. We will quote the load and tell you if it looks like more than one trip.",
      },
      {
        question: "Do I have to move items to the curb first?",
        answer:
          "No. If items are safely accessible, we remove them from the home, garage, or yard.",
      },
      {
        question: "How do I get a quote?",
        answer:
          "Use the free estimate form on this page or text photos to 810-242-0429.",
      },
    ],
    images: buildLocationImages(
      "Richmond",
      "the Macomb–St. Clair county line",
      "village",
    ),
  },
  {
    slug: "armada",
    name: "Armada",
    county: "Macomb County",
    regionId: "north-macomb",
    layout: "split",
    eyebrow: "Serving Armada",
    metaTitle: "Junk Removal Armada MI | Junk Command",
    metaDescription:
      "Need junk removal in Armada, Michigan? Junk Command handles village homes, estates, garages, and larger rural properties. Get a free estimate.",
    h1: "Junk Removal in Armada, MI",
    heroIntro:
      "Armada is village streets, fairgrounds-area traffic, and rural north Macomb roads toward Romeo, Richmond, and Memphis. Junk Command provides junk removal and property cleanouts for homeowners who need a crew that can handle both a living room and a barn.",
    localIntro: [
      "Armada’s residential core is compact, but the surrounding roads open into larger lots, outbuildings, and farm-adjacent properties. Main Street, Armada Ridge Road, and 32 Mile are the corridors that connect this village to Romeo and Richmond. That mix is the point: a polite village pickup one hour and a gravel-drive cleanout the next.",
      "Estate furniture, garage overflow, old appliances, and barn storage are the loads we see most. We ask about access before the truck rolls because village parking and long rural carries are both normal here.",
      "If the job is bigger than a few pieces, [estate cleanouts](/estate-cleanout) and [garage cleanouts](/garage-cleanout) are the right fit. We also serve [Richmond](/service-areas/richmond), [Memphis](/service-areas/memphis), [Romeo](/service-areas/romeo), and [Almont](/service-areas/almont).",
    ],
    featuredServiceSlugs: [...SERVICE_PRESETS.rural],
    servicesIntro:
      "Armada customers book [furniture removal](/furniture-removal), [appliance removal](/appliance-removal), garage and shed contents, and [yard debris](/yard-debris-removal) that piled up around outbuildings. Larger properties often add [construction debris](/construction-debris-removal) after a remodel or tear-out.",
    cleanoutHeading: "More Than Just Junk Pickup",
    cleanoutBody: [
      "Armada is where whole-property cleanouts show their value. Inherited homes, garages that became warehouses, and rural buildings with years of stored furniture are the jobs that stall a sale or a move.",
      "Junk Command can work the house and the outbuildings together when photos show the full picture. We quote by volume, plan the drive, and leave the property clearer than we found it — without promising a storefront we do not have in town.",
    ],
    midCtaTitle: "Got Junk in Armada?",
    midCtaDescription:
      "Furniture, appliances, garage clutter, or an entire property — send Junk Command a few photos and we will help you figure out the easiest way to get it gone.",
    nearbySlugs: ["richmond", "memphis", "romeo", "almont"],
    faqs: [
      {
        question: "How much does junk removal cost in Armada?",
        answer:
          "Cost follows volume and access. A village sofa pickup and a rural garage-plus-barn cleanout are different quotes. Photos of each area are the fastest way to get a real number.",
      },
      {
        question: "Does Junk Command provide same-day junk removal in Armada?",
        answer:
          "Same-day or next-day service may be available depending on the schedule. Armada sits on our north Macomb route with Romeo, Richmond, and Memphis.",
      },
      {
        question: "Can you clean out an entire house?",
        answer:
          "Yes. Whole-home and estate cleanouts are a regular Armada request, especially on larger lots with extra buildings.",
      },
      {
        question: "Do I have to move everything outside first?",
        answer:
          "No. We remove items from rooms, garages, sheds, and barns when they are safely accessible.",
      },
      {
        question: "Can I send photos for an estimate?",
        answer:
          "Yes. Use the free estimate form or text 810-242-0429. Include the driveway or parking if access is tight.",
      },
      {
        question: "Do you remove furniture and appliances?",
        answer:
          "Yes. Combining furniture and appliances in one Armada visit is common and usually more efficient.",
      },
    ],
    images: buildLocationImages(
      "Armada",
      "north Macomb County",
      "rural",
    ),
  },
  {
    slug: "romeo",
    name: "Romeo",
    county: "Macomb County",
    regionId: "north-macomb",
    layout: "gallery",
    eyebrow: "North Macomb Village",
    metaTitle: "Romeo MI Junk Removal | Village and Orchard Country | Junk Command",
    metaDescription:
      "Junk removal in Romeo, Michigan for historic village homes and north Macomb properties. About 40–50 minutes from Port Huron. Free photo estimate. 810-242-0429.",
    h1: "Junk Removal in Romeo Village and North Macomb",
    heroIntro:
      "Romeo is a historic north Macomb village — Main Street, older homes, and orchard-country roads — not a Port Huron neighborhood with a swapped name. Junk Command hauls furniture, appliances, garage overflow, and estate contents with careful carrying and a price you approve before we load.",
    localIntro: [
      "Romeo sits in Macomb County on the M-53 / Van Dyke corridor, ZIP 48065, with a compact historic village, nearby subdivisions, and roads that run toward orchard country and the Richmond area. Van Dyke, 32 Mile, and Main Street are the landmarks people use when they describe parking. Village lots are tight. Older interiors need a crew that plans the path through trim and stairs before the first piece moves.",
      "The drive from our Port Huron base is about 40 to 50 minutes southwest in ordinary traffic. That is farther than [Marysville](/service-areas/marysville) and a different county. We already travel this north Macomb / Richmond-area corridor, so Romeo is a scheduled stop, not a random pin. We do not have a Romeo office. We are a service-area business based in Port Huron. The truck comes to the property.",
      "The work is careful village work plus larger lots outside town. Historic homes, finished interiors, and businesses that cannot have a messy pile on Main Street are common. Estate furniture, basement boxes, garage overflow, patio sets after a downsizing, and leftover remodel debris from a shop are the usual loads. [Furniture removal](/furniture-removal) and [appliance removal](/appliance-removal) overlap on almost every visit. A [garage cleanout](/garage-cleanout) is often what people book first. An [estate cleanout](/estate-cleanout) is the right call when the whole house has to be empty.",
      "Richmond-area jobs that used to live on a thin template now land on this page or on [Marysville](/service-areas/marysville), depending on which town is closer to the address. If you are in Romeo proper, use this page. Pricing is the published model: curbside from $99 when qualifying items are already outside, full-service from $129 when we carry items out. Larger village or whole-house piles are quoted by volume from photos. You approve the number before we load.",
      "Romeo’s village core is walkable and historic; a few minutes out you are on orchard and acreage roads where a packed barn or a detached garage is the real job. We do not keep a crew sitting on Main Street. We schedule Romeo with other north Macomb and Richmond-area stops so the drive from Port Huron is used, not wasted. Tight village parking, older trim, and a long gravel carry outside town are the three things photos should show. We take the household side — furniture, appliances, boxed clutter, non-hazardous debris. Farm chemicals stay off the truck.",
      "Same-day is not something we promise at this distance. Next available window on a north Macomb route is the honest answer. Call or text 810-242-0429 or use the free estimate form. Indexed neighbors include [Marysville](/service-areas/marysville), [Imlay City](/service-areas/imlay-city) up M-53, [Lapeer](/service-areas/lapeer), and [Port Huron](/service-areas/port-huron).",
    ],
    localContext: {
      municipality: "Village of Romeo, Macomb County (ZIP 48065) — not St. Clair County.",
      neighborhoods:
        "The compact historic village sits on Main Street and the M-53 / Van Dyke corridor, with 32 Mile as the east-west marker. A few minutes out, lots open into orchard and acreage roads toward Richmond.",
      landmarks:
        "Romeo’s historic village district is listed on the National Register of Historic Places. The village is known for orchard country along the M-53 corridor north of Metro Detroit.",
      disposal:
        "The Village of Romeo contracts residential trash, recycling, yard waste, and limited bulk pickup. The village program allows a limited bulky item with regular service; extra items typically have to be scheduled with the hauler. Confirm current rules with the village. Construction debris, estate contents, and more than a curb item are junk-hauler jobs. Romeo is in Macomb County, so this is not a Smiths Creek Landfill municipal program — that landfill serves St. Clair County.",
    },
    featuredServiceSlugs: [...SERVICE_PRESETS.village],
    servicesIntro:
      "Romeo pickups include sofas, dining sets, mattresses, refrigerators, washers, garage overflow, and basement boxes. Village businesses sometimes add fixtures or leftover remodel debris. Light [construction debris](/construction-debris-removal) can ride along when it is mixed and non-hazardous. A single bulky piece is still worth a call if you do not want to walk it down village porch steps yourself.",
    cleanoutHeading: "Village Fronts and Whole-House Jobs",
    cleanoutBody: [
      "Historic and village properties in Romeo need a cleanout crew that protects trim, floors, and the front of the house. Inherited homes, move-outs, garages, basements, and whole-property jobs are the larger calls. We walk the property so keepers stay.",
      "A Main Street business reset and a house on orchard-country roads outside the village are both Romeo work, but parking and carry distance are different. We do not operate a Romeo office. Send photos of the items, the stairs, and the parking. We will tell you how the job fits a north Macomb route and what the load looks like before we leave Port Huron. Richmond-area addresses that are not in Romeo still belong on the [Marysville](/service-areas/marysville) page, which is where those old URLs now go.",
    ],
    midCtaTitle: "Got Junk in Romeo?",
    midCtaDescription:
      "Village furniture, a packed garage, or an estate cleanout — send photos and we will quote a Romeo pickup from Port Huron.",
    nearbySlugs: ["marysville", "imlay-city", "lapeer", "port-huron", "st-clair"],
    faqs: [
      {
        question: "How far is Romeo from Port Huron?",
        answer:
          "About 40 to 50 minutes southwest in ordinary traffic. Romeo is on our north Macomb / Richmond-area corridor. Same-day service is not guaranteed at this distance.",
      },
      {
        question: "Can you work in the historic village with limited parking?",
        answer:
          "Yes. Mention village parking, alleys, or tight streets when you send photos so we can plan staging. We do not leave a messy pile on Main Street.",
      },
      {
        question: "How much does junk removal cost in Romeo?",
        answer:
          "Volume and access. Curbside starts at $99 when items are outside. Full-service starts at $129 when we come inside. Older stairs and long basement carries can affect a larger quote. Photos confirm it first.",
      },
      {
        question: "Do you handle estate cleanouts?",
        answer:
          "Yes. Estate and inherited-home cleanouts are a regular Romeo request. We walk the property so keepers stay.",
      },
      {
        question: "I am near Richmond — is this the right page?",
        answer:
          "If the address is in Romeo, use this page. Richmond-area URLs redirect to Marysville. Send the address with your photos and we will route the job correctly.",
      },
      {
        question: "How do I get an estimate?",
        answer:
          "Use the free estimate form on this page or text photos to 810-242-0429. Include parking notes for village streets. Romeo is a scheduled north Macomb stop from Port Huron, not a same-day promise.",
      },
      {
        question: "Does the Village of Romeo pick up bulk junk?",
        answer:
          "The village contracts limited bulk pickup with regular residential service. Extra items typically have to be scheduled with the hauler. Confirm current rules with the village. Construction debris, estate contents, and more than a curb item are why people call Junk Command.",
      },
    ],
    images: buildLocationImages(
      "Romeo",
      "the north Macomb villages",
      "village",
    ),
  },
];
