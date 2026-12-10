import type { LocationPage } from "@/data/locations/types";
import {
  SERVICE_PRESETS,
  buildLocationImages,
} from "@/data/locations/images";

export const BLUE_WATER_LOCATIONS: LocationPage[] = [
  {
    slug: "port-huron",
    name: "Port Huron",
    county: "St. Clair County",
    regionId: "blue-water",
    layout: "editorial",
    eyebrow: "Based in Port Huron",
    metaTitle: "Port Huron Junk Removal | Local Crew, Photo Estimates | Junk Command",
    metaDescription:
      "Veteran-owned junk removal based in Port Huron, MI. Furniture, appliances, garages, and estate cleanouts with volume pricing and a free photo estimate.",
    h1: "Junk Removal Based in Port Huron, MI",
    heroIntro:
      "Junk Command is based in Port Huron, so junk removal here is a neighborhood stop — not a long-distance appointment. We haul furniture, appliances, garage clutter, and whole-property cleanouts across the Blue Water Area.",
    localIntro: [
      "Port Huron is a working city with older housing, rentals around SC4, downtown storefronts, and lakefront blocks that turn over with the seasons. From Military Street and Pine Grove to Lakeside, Edison, and the Black River canal area, the jobs here are mixed: a basement full of boxes, a sofa that will not fit down a tight stair, a garage that has not been parked in for years, or a rental that needs to be empty before the next lease.",
      "Because we are based here, we already plan around bridge traffic, winter sidewalks, alley parking, and the kind of older trim and narrow halls you find in many Port Huron homes. We aim to offer same-day or next-day service whenever our schedule allows. Appointments are booked on a first-come, first-served basis.",
      "If you are moving, listing a house, turning a rental, or just tired of staring at the pile, [furniture removal](/furniture-removal) and [appliance removal](/appliance-removal) are usually part of the same visit. Cleaning out an entire property? Our [estate cleanout](/estate-cleanout) crew can handle furniture, appliances, and miscellaneous household junk without turning it into a weekend project. A dead backyard spa is [hot tub removal](/hot-tub-removal), not a leftover for the weekly cart.",
      "Pricing here is the same as the rest of the site: curbside starts at $99 when qualifying items are already outside, and full-service starts at $129 when we carry items out. Larger Port Huron piles are quoted by truck volume from photos. You approve the number before we load. We do not publish a street address because this is a service-area business — the crew comes to you.",
      "Call or text 810-242-0429 or use the free estimate form on this page. Nearby we also run [Fort Gratiot](/service-areas/fort-gratiot), [Marysville](/service-areas/marysville), [Kimball Township](/service-areas/kimball-township), [St. Clair](/service-areas/st-clair), and [Smiths Creek](/service-areas/smiths-creek).",
    ],
    localContext: {
      municipality:
        "City of Port Huron, the county seat of St. Clair County, Michigan.",
      neighborhoods:
        "Jobs here run through downtown on Military Street and Huron Avenue (the Military Road Historic District), Pine Grove, Lakeside along Gratiot, and the Black River canal area near SC4. Older housing, rentals, and lakefront blocks all sit inside the city limits — not a neighboring township.",
      landmarks:
        "Well-known markers include the Blue Water Bridge, Pine Grove Park and the Huron Lightship, Lakeside Park and Beach, Lighthouse Park with the Fort Gratiot Light Station (in Port Huron, not Fort Gratiot Township), McMorran Place, and the Thomas Edison Depot Museum.",
      disposal:
        "St. Clair County’s landfill is Smiths Creek Landfill on Smiths Creek Road. Construction debris, garage and estate cleanouts, items still inside the house, and mixed household junk are the jobs Junk Command quotes from photos. We are a junk removal company, not the city’s garbage route.",
    },
    featuredServiceSlugs: [...SERVICE_PRESETS.urban],
    servicesIntro:
      "Most Port Huron calls mix household junk with bulky pieces that will not go in the weekly cart. We take sofas, mattresses, refrigerators, washers, boxed clutter, and garage overflow from the room where it sits. A [garage cleanout](/garage-cleanout) is often the fastest way to get a house back in usable shape before a move or remodel.",
    cleanoutHeading: "More Than Just Junk Pickup",
    cleanoutBody: [
      "Port Huron has a lot of property turnover — inherited homes, student and workforce rentals, foreclosure cleanups, and families who need a house emptied before closing. Junk Command handles those higher-value cleanouts with the same crew that does a single sofa pickup.",
      "That includes estate properties, rental turnovers, move-out debris, garages, basements, storage leftover, and whole-house jobs. If the property is going on the market, we can also help with [estate cleanout](/estate-cleanout) debris so showings are not competing with leftover contents. Send a few photos and we will tell you whether it is a quick load or a full cleanout day.",
    ],
    midCtaTitle: "Got Junk in Port Huron?",
    midCtaDescription:
      "Furniture, appliances, garage clutter, or an entire house — send Junk Command a few photos and we will help you figure out the easiest way to get it gone.",
    nearbySlugs: [
      "fort-gratiot",
      "marysville",
      "kimball-township",
      "st-clair",
      "smiths-creek",
    ],
    extraSections: [
      {
        heading: "Helping parents downsize in Port Huron",
        body: [
          "Helping a parent move into assisted living, a smaller home, or a family member’s house in Port Huron? Start with [senior downsizing](/senior-transition). Whole-house jobs after a death or listing are an [estate cleanout](/estate-cleanout). A locker that still holds overflow is a [storage unit cleanout](/storage-unit-cleanout).",
          "Families who live out of town can send walkthrough photos or a short video. Junk Command quotes from that, then coordinates access with a local relative, realtor, or facility staff. Pricing is quoted after we see the job. You approve the number before we load.",
        ],
      },
    ],
    faqs: [
      {
        question: "How much does junk removal cost in Port Huron?",
        answer:
          "Pricing is based mainly on how much space the load takes in the truck, plus access and any special handling. Photos usually get you a confirmed range before we arrive. Call or text 810-242-0429.",
      },
      {
        question: "Do you offer same-day junk removal in Port Huron?",
        answer:
          "Port Huron is our home base, so openings appear here more often than in farther towns. We aim to offer same-day or next-day service whenever our schedule allows. Appointments are booked on a first-come, first-served basis.",
      },
      {
        question: "Can you clean out a rental or inherited house?",
        answer:
          "Yes. Full-property cleanouts are a regular part of our Port Huron work — furniture, appliances, boxed contents, and garage overflow included. We walk the property with you so keepers stay and junk leaves.",
      },
      {
        question: "Do I have to move everything to the curb?",
        answer:
          "No. If items are safely accessible, we remove them from rooms, basements, garages, and porches. You do not need to stage a pile at the street first.",
      },
      {
        question: "Can I send photos for an estimate?",
        answer:
          "Yes. Photos are the fastest way to get a useful quote. Text them to 810-242-0429 or use the free estimate form on this page.",
      },
    ],
    images: buildLocationImages("Port Huron", "the Blue Water Area", "urban"),
  },
  {
    slug: "fort-gratiot",
    name: "Fort Gratiot",
    county: "St. Clair County",
    regionId: "blue-water",
    layout: "split",
    eyebrow: "Serving Fort Gratiot",
    metaTitle: "Fort Gratiot Township Junk Removal | Lakeshore & 24th Ave | Junk Command",
    metaDescription:
      "Junk removal in Fort Gratiot, Michigan — lakeshore homes, township garages, and retail corridors. Volume pricing and a free photo estimate from Port Huron.",
    h1: "Junk Removal in Fort Gratiot Township",
    heroIntro:
      "Need junk gone without the hassle? Junk Command provides straightforward junk removal and property cleanouts throughout Fort Gratiot Township, from the 24th Avenue corridor to lakeshore streets off Lakeshore Road.",
    localIntro: [
      "Fort Gratiot sits just north of Port Huron, with a mix of year-round homes, lake-influenced properties, retail along 24th Avenue, and quieter township roads toward Keewahdin, Krafft, and State Road. After a windy stretch off Lake Huron, patios and garages fill up fast. Weekend openings and seasonal closings also create a predictable run of furniture and appliance pickups.",
      "We already run this township regularly from our Port Huron base, so Fort Gratiot is not a special trip. Jobs range from a dead freezer in a garage to a lakeshore cottage reset, retail fixtures near Birchwood Mall, or a family consolidating an inherited house.",
      "If the load is mixed, that is normal. [Garage cleanouts](/garage-cleanout) here often uncover old furniture, seasonal gear, and appliances that never made it to the curb. We confirm pricing before we load and protect driveways and finished interiors — important in association neighborhoods and well-kept township streets.",
      "Curbside pickup starts at $99 when items are already outside. Full-service starts at $129 when we come inside. Cottage cleanouts and packed garages are quoted by volume from photos. Fort Gratiot is minutes from our Port Huron base, so it is a regular route, not a long-haul appointment.",
      "We also run [Port Huron](/service-areas/port-huron), [Marysville](/service-areas/marysville), [Kimball Township](/service-areas/kimball-township), [Smiths Creek](/service-areas/smiths-creek), and [St. Clair](/service-areas/st-clair). Call or text 810-242-0429 or use the free estimate form.",
    ],
    localContext: {
      municipality:
        "Fort Gratiot Charter Township, St. Clair County, immediately north of the City of Port Huron.",
      neighborhoods:
        "Residential and commercial streets cluster along 24th Avenue (M-25 / Pine Grove Avenue), with lakeshore homes off Lakeshore Road and quieter township roads toward Keewahdin, Krafft, and State Road.",
      landmarks:
        "The 24th Avenue commercial corridor is anchored by Birchwood Mall. Fort Gratiot County Park sits on Lake Huron with a public beach and boardwalk. The Fort Gratiot Light Station is a nearby Port Huron landmark, not inside the township line.",
      disposal:
        "Fort Gratiot Township contracts township-wide residential trash, recycling, and seasonal yard waste. The township’s published bulk rule is one bulk item per household with regular pickup (furniture such as mattresses, couches, and tables). Metal and Freon appliances typically have to be arranged with the township’s hauler rather than left as ordinary trash. Confirm current rules with the township. Large volumes, construction debris, and items still inside the house are junk-hauler jobs. County disposal is Smiths Creek Landfill.",
    },
    featuredServiceSlugs: [...SERVICE_PRESETS.waterfront],
    servicesIntro:
      "Fort Gratiot customers most often need [furniture removal](/furniture-removal), [appliance removal](/appliance-removal), garage resets, and outdoor items after lake weather. We also handle [construction debris](/construction-debris-removal) that the weekly cart will not take and larger [estate cleanouts](/estate-cleanout) when a house needs to be emptied. A spa that died on a lakeshore deck is [hot tub removal](/hot-tub-removal).",
    cleanoutHeading: "More Than Just Junk Pickup",
    cleanoutBody: [
      "Township properties here are not always a single-room job. Cottages, split-levels, and houses with packed garages often need a full cleanout before a listing, a family visit, or a seasonal opening.",
      "Junk Command can help with inherited homes, rental turnovers, moving cleanouts, garages, basements, and whole-property jobs. Send photos of the pile, the stairs, and the parking so we can tell you whether it is a short stop or a dedicated cleanout.",
    ],
    midCtaTitle: "Got Junk in Fort Gratiot?",
    midCtaDescription:
      "Lake-house clutter, garage overflow, or a full house — send a few photos and Junk Command will quote the job before we roll.",
    nearbySlugs: [
      "port-huron",
      "marysville",
      "kimball-township",
      "st-clair",
      "smiths-creek",
    ],
    extraSections: [
      {
        heading: "Senior move-outs in Fort Gratiot Township",
        body: [
          "Helping a parent leave a lakeshore or township house in Fort Gratiot? Start with [senior downsizing](/senior-transition). Whole-house jobs after a death or listing are an [estate cleanout](/estate-cleanout). A locker that still holds overflow is a [storage unit cleanout](/storage-unit-cleanout).",
          "Families who live out of town can send walkthrough photos or a short video. Junk Command quotes from that, then coordinates access with a local relative, realtor, or facility staff. Pricing is quoted after we see the job. You approve the number before we load.",
        ],
      },
    ],
    faqs: [
      {
        question: "How much does junk removal cost in Fort Gratiot?",
        answer:
          "Quotes are volume-based. A single appliance is priced differently than a packed garage or cottage cleanout. Photos of the load and access help us confirm a number before arrival.",
      },
      {
        question: "Do you remove items from lakeshore homes?",
        answer:
          "Yes. We regularly serve Fort Gratiot lakeshore and township streets. Tell us about parking, HOA rules, and whether items are upstairs or in a garage so we can plan the path to the truck.",
      },
      {
        question: "Can you take furniture and appliances together?",
        answer:
          "Yes. Combining bulky furniture, appliances, and general junk in one visit is usually more efficient than booking separate pickups.",
      },
      {
        question: "Do I need to be home for the pickup?",
        answer:
          "Someone who can confirm what goes and what stays should be available, or you can leave clear instructions and photos. We walk the pile before loading.",
      },
      {
        question: "Do you offer same-day junk removal in Fort Gratiot?",
        answer:
          "Fort Gratiot is minutes from our Port Huron base. We aim to offer same-day or next-day service whenever our schedule allows. Appointments are booked on a first-come, first-served basis.",
      },
      {
        question: "Does Fort Gratiot Township pick up bulk junk?",
        answer:
          "The township’s contracted residential program allows a limited bulk item with regular pickup. Metal and Freon appliances typically have to be arranged with the township’s hauler. Confirm current rules with Fort Gratiot Township. Call us for large volumes, construction debris, or items we carry out of the house.",
      },
    ],
    images: buildLocationImages(
      "Fort Gratiot",
      "the Lake Huron shoreline communities",
      "waterfront",
    ),
  },
  {
    slug: "marysville",
    name: "Marysville",
    county: "St. Clair County",
    regionId: "blue-water",
    layout: "gallery",
    eyebrow: "Serving Marysville",
    metaTitle: "Marysville MI Junk Removal | St. Clair River Homes | Junk Command",
    metaDescription:
      "Junk removal in Marysville, Michigan — riverfront streets, Huron Boulevard neighborhoods, and packed garages. Free photo estimate from a Port Huron crew.",
    h1: "Junk Removal Along the Marysville River Corridor",
    heroIntro:
      "Marysville homes, riverfront properties, and neighborhood garages are a regular stop for Junk Command. We remove bulky furniture, appliances, and cleanout debris with clear pricing from a veteran-owned Port Huron crew.",
    localIntro: [
      "Marysville sits just south of Port Huron along the St. Clair River — tidy ranches, established neighborhoods off Huron Boulevard and Wills Road, riverfront streets along Busha Highway, and business pockets on Gratiot and Michigan Avenue. The jobs here often start with a remodel, a move, or an appliance delivery that leaves something bulky with nowhere to go.",
      "Because Marysville is minutes from our shop, we treat it as a local route, not a long haul. Finished floors, attached garages, and well-kept entries are common, so careful carrying matters as much as getting the truck loaded. We protect doorways, confirm keepers, and leave the driveway presentable.",
      "If you are clearing space before winter parking, summer guests, or a listing, [furniture removal](/furniture-removal) and a [garage cleanout](/garage-cleanout) are the two calls we hear most. We are also nearby when you need junk hauled in [Port Huron](/service-areas/port-huron) or [St. Clair](/service-areas/st-clair).",
      "Marysville pricing uses the same published floors: curbside from $99 and full-service from $129, then volume for larger piles. Photos of the furniture, appliances, or garage get you a confirmed range. You approve the price before we load. This is still a service-area pickup — we come to the house; there is no shop counter to visit.",
      "We aim to offer same-day or next-day service whenever our schedule allows. Appointments are booked on a first-come, first-served basis. Call or text 810-242-0429 or open the free estimate form. We also serve [Fort Gratiot](/service-areas/fort-gratiot), [Kimball Township](/service-areas/kimball-township), [Marine City](/service-areas/marine-city), and [Romeo](/service-areas/romeo).",
    ],
    localContext: {
      municipality: "City of Marysville, St. Clair County, south of Port Huron on the St. Clair River.",
      neighborhoods:
        "Established neighborhoods sit off Huron Boulevard and Wills Road, with riverfront streets along Busha Highway and business pockets on Gratiot and Michigan Avenue.",
      landmarks:
        "Chrysler Beach and the city riverfront, Marysville City Park on East Huron Boulevard, Veterans Park, the living-shoreline boardwalk along River Road, and Morton Park on Busha Highway are the markers most residents use.",
      disposal:
        "The City of Marysville collects bulky items with regular residential trash when they are at the curb and follow city rules. Construction materials, auto parts, and hazardous items are not a city-cart job — the city points residents to St. Clair County landfill information for those. Confirm current set-out rules with Marysville Public Services. Garage cleanouts, remodel debris, and more than a curb pile are when to call Junk Command. County disposal is Smiths Creek Landfill.",
    },
    featuredServiceSlugs: [...SERVICE_PRESETS.village],
    servicesIntro:
      "Typical Marysville loads include sofas, mattresses, washers and dryers, basement boxes, and garage overflow. We also handle [appliance removal](/appliance-removal) after a delivery and [garage cleanouts](/garage-cleanout) before a remodel. Light [construction debris](/construction-debris-removal) can ride along when it is non-hazardous and mixed with household junk. A spa blocking a riverfront patio is [hot tub removal](/hot-tub-removal) before listing photos.",
    cleanoutHeading: "More Than Just Junk Pickup",
    cleanoutBody: [
      "Marysville cleanouts are often tied to a deadline: a closing, a family coming in, or a garage that needs to become a parking space again. Junk Command can empty rooms, garages, and basements in one coordinated visit instead of a week of dump runs.",
      "We help with inherited homes, move-outs, rental turnovers, and whole-property jobs. If the house is being sold, our [estate cleanout](/estate-cleanout) service can take the contents that will not transfer with the sale.",
    ],
    midCtaTitle: "Got Junk in Marysville?",
    midCtaDescription:
      "Send a few photos of the furniture, appliances, or garage pile. Junk Command will quote the job and help you pick a window that fits.",
    nearbySlugs: [
      "port-huron",
      "st-clair",
      "kimball-township",
      "fort-gratiot",
      "romeo",
      "marine-city",
    ],
    extraSections: [
      {
        heading: "Helping parents downsize in Marysville",
        body: [
          "Helping a parent move into assisted living or a smaller home in Marysville? Start with [senior downsizing](/senior-transition). Whole-house jobs after a death or listing are an [estate cleanout](/estate-cleanout). A locker that still holds overflow is a [storage unit cleanout](/storage-unit-cleanout).",
          "Families who live out of town can send walkthrough photos or a short video. Junk Command quotes from that, then coordinates access with a local relative, realtor, or facility staff. Pricing is quoted after we see the job. You approve the number before we load.",
        ],
      },
    ],
    faqs: [
      {
        question: "How much does junk removal cost in Marysville?",
        answer:
          "Cost depends on volume and access. Photos get you a confirmed range. We price the load before anything goes on the truck.",
      },
      {
        question: "Can you remove items from inside the house?",
        answer:
          "Yes. Full-service removal means we take items from rooms, basements, and garages when they are safely accessible. You do not have to drag everything to the curb.",
      },
      {
        question: "Do you serve riverfront Marysville streets?",
        answer:
          "Yes. We regularly work Marysville neighborhoods along the river corridor and inland streets. Tell us about parking and stairs when you send photos.",
      },
      {
        question: "Can you take a washer and a sofa in one trip?",
        answer:
          "Usually yes. Combining furniture and appliances is common and often cheaper than two separate visits.",
      },
      {
        question: "How do I get an estimate?",
        answer:
          "Use the free estimate form on this page or text photos to 810-242-0429. Include access notes if items are in a basement or tight garage.",
      },
      {
        question: "Does Marysville pick up bulky items with city trash?",
        answer:
          "Yes — the City of Marysville collects bulky items with regular residential trash when they are at the curb and follow city rules. Construction materials and large indoor piles are not a city-cart job. Confirm current rules with Marysville Public Services, or send photos if you want Junk Command to carry it out.",
      },
    ],
    images: buildLocationImages(
      "Marysville",
      "the St. Clair River corridor",
      "village",
    ),
  },
  {
    slug: "kimball-township",
    name: "Kimball Township",
    county: "St. Clair County",
    regionId: "blue-water",
    layout: "editorial",
    eyebrow: "Kimball · Wadhams · Smiths Creek",
    metaTitle: "Kimball Township Junk Removal | Wadhams & Smiths Creek | Junk Command",
    metaDescription:
      "Junk removal near Kimball, Wadhams, and Smiths Creek. Barns, long driveways, and mixed rural loads from a Port Huron crew. Free photo estimate. 810-242-0429.",
    h1: "Junk Removal Near Kimball, Wadhams & Smiths Creek",
    heroIntro:
      "Searching junk removal near Kimball MI? Junk Command is the Port Huron crew already running Wadhams, Smiths Creek, and the I-69 corridor — long driveways, pole barns, and mixed rural loads included.",
    localIntro: [
      "West of Port Huron, Kimball MI mixes subdivision streets with acreage, workshops, detached garages, and inherited storage spread across more than one building. Lapeer Road, Range Road, Allen Road, Wadhams, Smiths Creek, and the I-69 corridor are the routes we already travel, so junk removal near Kimball is a regular Blue Water stop — not a special trip from Detroit.",
      "The hard part of these jobs is rarely just weight. Gravel drives, uneven barn floors, low basement ceilings, and items stored far from the truck all change how we stage a crew. Photos of the buildings and the path out save time on estimate day.",
      "If the garage, barn, and house all have stuff that needs to leave, that is a [property cleanout](/estate-cleanout), not a single-item pickup. We also handle [construction debris](/construction-debris-removal) that built up around outbuildings. Nearby, we also serve [Port Huron](/service-areas/port-huron), [Fort Gratiot](/service-areas/fort-gratiot), and dedicated [Smiths Creek](/service-areas/smiths-creek) pickups on the same west-county roads.",
      "Rural Kimball quotes still start from the published floors: curbside from $99 and full-service from $129. Multi-building cleanouts are priced by volume and may take more than one load. Photos of the driveway, the buildings, and the pile get you a number before we roll west of Port Huron. You approve the price before we load.",
      "We aim to offer same-day or next-day service whenever our schedule allows. Appointments are booked on a first-come, first-served basis. Call or text 810-242-0429 or use the free estimate form. We also serve [Marysville](/service-areas/marysville) and [St. Clair](/service-areas/st-clair).",
    ],
    localContext: {
      municipality:
        "Kimball Township, St. Clair County, west of Port Huron. Wadhams and Smiths Creek are communities in the township.",
      neighborhoods:
        "The township mixes subdivision streets with acreage along Lapeer Road, Range Road, Allen Road, Wadhams, Smiths Creek, and the I-69 corridor — not a single downtown grid.",
      landmarks:
        "St. Clair County International Airport is in Kimball Township. Smiths Creek Landfill, the county’s municipal landfill, is on Smiths Creek Road in the Smiths Creek community of the township.",
      disposal:
        "Kimball Township does not run a township-wide garbage contract. Residents hire their own private hauler, so bulky-item rules depend on that company. The township sometimes hosts cleanup dumpster events at the township office; those are occasional, not a weekly cart. Public and commercial customers can take acceptable municipal solid waste to Smiths Creek Landfill. Construction debris, barns, and multi-building piles are junk-hauler work.",
    },
    featuredServiceSlugs: [...SERVICE_PRESETS.rural],
    servicesIntro:
      "Kimball jobs lean toward [garage cleanouts](/garage-cleanout), barn and shed contents, [estate cleanouts](/estate-cleanout), and mixed household junk. [Furniture removal](/furniture-removal) and [appliance removal](/appliance-removal) are usually part of the same load when a family is clearing an inherited property.",
    cleanoutHeading: "More Than Just Junk Pickup",
    cleanoutBody: [
      "Larger Kimball properties collect years of tools, furniture, freezers, boxes, and outdoor items before anyone calls a hauler. Junk Command is set up for that — multiple buildings, mixed loads, and a crew that treats rural access as normal work.",
      "We help with estates, inherited homes, rental houses, moving cleanouts, garages, basements, and whole-property jobs. You do not need a dumpster sitting in the drive for a week if the goal is simply to get the unwanted stuff gone.",
    ],
    midCtaTitle: "Need Junk Removal Near Kimball?",
    midCtaDescription:
      "Barn, garage, basement, or the whole property — send photos and we will tell you what the job looks like before we roll west of Port Huron.",
    nearbySlugs: [
      "port-huron",
      "marysville",
      "fort-gratiot",
      "st-clair",
      "smiths-creek",
    ],
    extraSections: [
      {
        heading: "Senior downsizing in Kimball Township",
        body: [
          "Helping a parent leave a Kimball, Wadhams, or Smiths Creek house — including a second garage or barn? Start with [senior downsizing](/senior-transition). Whole-house jobs after a death or listing are an [estate cleanout](/estate-cleanout). A locker that still holds overflow is a [storage unit cleanout](/storage-unit-cleanout).",
          "Families who live out of town can send walkthrough photos or a short video. Junk Command quotes from that, then coordinates access with a local relative, realtor, or facility staff. Pricing is quoted after we see the job. You approve the number before we load.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do you offer junk removal near Kimball MI?",
        answer:
          "Yes. Kimball, Wadhams, and Smiths Creek (48074 / 48094) are everyday stops on our Port Huron routes. Call or text 810-242-0429 with photos and your address — we will confirm the appointment.",
      },
      {
        question: "Do you clean out barns and pole buildings in Kimball?",
        answer:
          "Yes, as long as the contents are non-hazardous and we can access them safely. Photos of the building, the driveway, and the pile help us quote accurately.",
      },
      {
        question: "How is junk removal priced for larger properties?",
        answer:
          "We still price by volume and access. A multi-building cleanout may take more than one load. We discuss that up front so there are no surprises.",
      },
      {
        question: "Can you remove junk from a basement and a garage in one visit?",
        answer:
          "Yes, if it fits the scheduled truck space. Combining areas is common in Kimball Township and usually more efficient.",
      },
      {
        question: "Do I have to sort everything first?",
        answer:
          "You should set aside anything you want to keep. We can help identify junk versus keepers on site, but we do not provide full estate-sale packing services.",
      },
      {
        question: "Do you offer same-day junk removal in Kimball Township?",
        answer:
          "Kimball is on our everyday Blue Water routes. We aim to offer same-day or next-day service whenever our schedule allows. Appointments are booked on a first-come, first-served basis.",
      },
      {
        question: "Does Kimball Township pick up bulk junk at the curb?",
        answer:
          "No township-wide garbage contract. Residents hire their own private hauler, so bulky-item rules depend on that company. The township sometimes hosts cleanup dumpster events. Smiths Creek Landfill on Smiths Creek Road is the county landfill. Call Junk Command for barns, construction debris, and multi-building piles.",
      },
    ],
    images: buildLocationImages(
      "Kimball Township",
      "western St. Clair County",
      "rural",
    ),
  },
  {
    slug: "smiths-creek",
    name: "Smiths Creek",
    county: "St. Clair County",
    regionId: "blue-water",
    layout: "editorial",
    eyebrow: "Smiths Creek · 48074",
    metaTitle: "Smiths Creek MI Junk Removal | West County Acreage | Junk Command",
    metaDescription:
      "Junk removal in Smiths Creek, Michigan — rural lots, barns, and packed garages about 15–20 minutes west of Port Huron. Volume quotes. Call 810-242-0429.",
    h1: "Junk Removal in Smiths Creek, Michigan",
    heroIntro:
      "Smiths Creek is rural St. Clair County, not a downtown curb. Junk Command hauls furniture, appliances, garage overflow, and barn contents from properties west of Port Huron where the driveway, the outbuilding, and the path to the truck matter as much as the pile.",
    localIntro: [
      "Smiths Creek is an unincorporated community in Kimball Township — ZIP 48074 — with acreage, workshops, detached garages, and houses set back from the road. It is not a walkable village core. Jobs here are defined by gravel drives, pole barns, low basement ceilings, and items stored far from where a trailer can sit. If you have been searching for junk removal in Smiths Creek specifically, this page is that stop, separate from the broader [Kimball Township](/service-areas/kimball-township) page.",
      "The drive from our Port Huron base is about 15 to 20 minutes west in ordinary traffic. We already run these roads with Wadhams and the I-69 corridor, so Smiths Creek is a regular west-county pickup, not a Detroit-metro dispatch. There is no public street address on this site because we are a service-area business. The crew comes to the property.",
      "Property types are mixed rural: a ranch with a packed two-car garage, a house plus a shop, an inherited place with a freezer in the barn, or a rental that collected leftover furniture across more than one building. Range Road, Lapeer Road, and the roads toward Wadhams are the usual landmarks people use when they describe access. Photos of the driveway and the buildings save a wasted site visit.",
      "The work we do here is [garage cleanouts](/garage-cleanout), barn and shed contents, [estate cleanouts](/estate-cleanout) when a family is emptying an inherited property, [furniture removal](/furniture-removal), and [appliance removal](/appliance-removal) — often all on the same load. [Construction debris](/construction-debris-removal) from a small addition or a torn-down shed can ride along when it is mixed, non-hazardous, and already on the ground. We are not a hazardous-waste contractor. Fuels, wet paint, and asbestos stay off the truck.",
      "Pricing follows volume and access, same as every other Junk Command page. Curbside Command starts at $99 when qualifying items are already outside. Full-service Command starts at $129 when we carry items out of a house, garage, or barn. Multi-building cleanouts may take more than one load. We say that up front from photos. You approve the price before we load.",
      "Addresses people call Smiths Creek are often on Smiths Creek Road, Range Road, or the grid west of Wadhams — a house, a garage, and at least one extra building. If your mail says Kimball Township but you tell neighbors you live in Smiths Creek, use this page. The [Kimball Township](/service-areas/kimball-township) page is the broader township stop. This one is for the 48074 community people actually name when they call.",
      "We aim to offer same-day or next-day service whenever our schedule allows. Appointments are booked on a first-come, first-served basis. Call or text 810-242-0429 or use the free estimate form. Nearby we also serve [Port Huron](/service-areas/port-huron), [Marysville](/service-areas/marysville), and [Fort Gratiot](/service-areas/fort-gratiot).",
    ],
    localContext: {
      municipality:
        "Smiths Creek is an unincorporated community in Kimball Township, St. Clair County (ZIP 48074) — not its own city.",
      neighborhoods:
        "Addresses people call Smiths Creek are often on Smiths Creek Road, Range Road, or the grid west of Wadhams: a house, a garage, and often an extra outbuilding set back from the road.",
      landmarks:
        "Smiths Creek Landfill (St. Clair County Environmental Services) is the area landfill, on Smiths Creek Road. It is the county facility that receives municipal solid waste from commercial haulers and the public.",
      disposal:
        "There is no city bulky-item program here because Smiths Creek is not a city. Household garbage is whatever private hauler the property uses under Kimball Township’s hire-your-own-hauler model. Residents and haulers can take acceptable waste to Smiths Creek Landfill; hours and accepted materials are on the county landfill page. Barn contents, construction debris, and whole-property piles are why people call Junk Command instead of making landfill runs.",
    },
    featuredServiceSlugs: [...SERVICE_PRESETS.rural],
    servicesIntro:
      "Smiths Creek calls lean toward packed garages, barn overflow, mixed household junk, and bulky furniture that never made it to the curb. Combining [furniture removal](/furniture-removal) with [appliance removal](/appliance-removal) is common when a family is clearing an inherited lot. A [garage cleanout](/garage-cleanout) is often the first visit that tells us whether the house itself needs an [estate cleanout](/estate-cleanout). A tub behind a fence or out past the garage is [hot tub removal](/hot-tub-removal).",
    cleanoutHeading: "Barn, Garage, and House — One Plan",
    cleanoutBody: [
      "Smiths Creek properties collect tools, freezers, boxed clutter, and outdoor junk across more than one building before anyone calls a hauler. Treating that as a single-item sofa pickup wastes everyone’s time. We quote the buildings you actually need emptied and stage the crew for gravel drives and long carries.",
      "You do not need a dumpster sitting in the yard for a week if the goal is simply to get the unwanted stuff gone. Mark keepers. Send photos of each building and the path out. We will tell you whether it is one load or a staged cleanout before we roll west of Port Huron. If the address is Wadhams or another Kimball Township road that is not Smiths Creek, use the [Kimball Township](/service-areas/kimball-township) page — same crew, clearer routing.",
    ],
    midCtaTitle: "Need Junk Gone in Smiths Creek?",
    midCtaDescription:
      "Barn, garage, basement, or the whole property — send photos and we will quote the Smiths Creek job before we leave Port Huron.",
    nearbySlugs: [
      "kimball-township",
      "port-huron",
      "marysville",
      "fort-gratiot",
      "imlay-city",
    ],
    faqs: [
      {
        question: "Is Smiths Creek part of Kimball Township?",
        answer:
          "Yes. Smiths Creek is an unincorporated community in Kimball Township (48074). This page is for Smiths Creek addresses specifically. Kimball Township and Wadhams jobs are covered on the Kimball page.",
      },
      {
        question: "How far are you from Smiths Creek?",
        answer:
          "About 15 to 20 minutes west of our Port Huron base in ordinary traffic. It is a regular west-county stop, not a special long-distance trip.",
      },
      {
        question: "Do you clean out barns and pole buildings?",
        answer:
          "Yes, as long as the contents are non-hazardous and we can access them safely. Photos of the building, the driveway, and the pile help us quote accurately.",
      },
      {
        question: "How is junk removal priced for larger properties?",
        answer:
          "By volume and access. Curbside starts at $99. Full-service starts at $129. A multi-building cleanout may take more than one load. We discuss that from photos before we arrive.",
      },
      {
        question: "Do I have to sort everything first?",
        answer:
          "Set aside anything you want to keep. We can help identify junk versus keepers on site, but we do not provide full estate-sale packing services.",
      },
      {
        question: "How do I get an estimate?",
        answer:
          "Use the free estimate form on this page or text photos to 810-242-0429. Include the driveway and any buildings that need to be cleared.",
      },
      {
        question: "Is Smiths Creek Landfill in Smiths Creek?",
        answer:
          "Yes. Smiths Creek Landfill is St. Clair County’s municipal landfill on Smiths Creek Road in this community. It accepts municipal solid waste from commercial haulers and the public. There is no city bulky-item program because Smiths Creek is not a city. Residents use a private hauler or the landfill; we haul the piles you do not want to trailer yourself.",
      },
    ],
    images: buildLocationImages(
      "Smiths Creek",
      "western St. Clair County",
      "rural",
    ),
  },
  {
    slug: "st-clair",
    name: "St. Clair",
    county: "St. Clair County",
    regionId: "blue-water",
    layout: "split",
    eyebrow: "Serving St. Clair",
    metaTitle: "St. Clair MI Riverfront Junk Removal | Historic Homes | Junk Command",
    metaDescription:
      "Junk removal in St. Clair, Michigan for riverfront and neighborhood homes. Careful carrying, volume pricing, and a free photo estimate from Port Huron.",
    h1: "Riverfront Junk Removal in St. Clair, Michigan",
    heroIntro:
      "From riverfront homes near the boardwalk to neighborhoods off Range Road, Junk Command provides junk removal in St. Clair with careful handling, clear pricing, and a veteran-owned crew based just upriver in Port Huron.",
    localIntro: [
      "St. Clair is a river city with historic homes, waterfront properties, a compact downtown, and residential streets that branch west from M-29 and Clinton Avenue. There is not much room here for a messy curb pile or careless loading — Palmer Park, the boardwalk, and downtown blocks put the work in view.",
      "We run St. Clair as a natural stop south of Marysville. Older entries, riverfront parking, and finished interiors mean we plan the carry before we lift. Estate contents, pre-listing garage cleanups, and appliance changeouts are the usual reasons people call.",
      "If you are getting a house ready for guests, buyers, or a remodel, [estate cleanouts](/estate-cleanout) and [furniture removal](/furniture-removal) are the services that come up most. We also serve nearby [Marysville](/service-areas/marysville) and [Port Huron](/service-areas/port-huron) on the same river corridor.",
      "St. Clair jobs use the same pricing model: curbside from $99, full-service from $129, then volume for larger piles. Riverfront parking and long carries can affect the quote, which is why photos of the path out matter. You approve the number before we load. We come to the property — this is not a drop-off shop.",
      "Call or text 810-242-0429 or open the free estimate form. We also run [Fort Gratiot](/service-areas/fort-gratiot), [Kimball Township](/service-areas/kimball-township), and [Marine City](/service-areas/marine-city) downriver.",
    ],
    localContext: {
      municipality: "City of St. Clair, St. Clair County, on the St. Clair River south of Marysville.",
      neighborhoods:
        "Historic and riverfront homes cluster near downtown and M-29 / Riverside, with residential streets branching west from Clinton Avenue and Range Road.",
      landmarks:
        "Palmer Park and the St. Clair River boardwalk sit next to downtown. Rotary Park follows the Pine River off Clinton Avenue. Freighter watching from the boardwalk is the local landmark most people name.",
      disposal:
        "The City of St. Clair has a bulky-item program through its waste contractor. Large furniture and many appliances can go to the curb when they follow the city’s current rules; construction materials, hazardous waste, and tires generally do not. Confirm pickup with the city or its hauler — we do not list days here because programs change. Whole-house cleanouts and remodel debris are junk-hauler jobs. County disposal is Smiths Creek Landfill.",
    },
    featuredServiceSlugs: [...SERVICE_PRESETS.waterfront],
    servicesIntro:
      "St. Clair pickups often include sofas, dining sets, appliances from riverfront homes, patio furniture after storms, and garage overflow before a listing. We also handle [appliance removal](/appliance-removal) and [garage cleanouts](/garage-cleanout) without leaving debris on a visible driveway. A dead spa on a riverfront deck is [hot tub removal](/hot-tub-removal).",
    cleanoutHeading: "More Than Just Junk Pickup",
    cleanoutBody: [
      "Riverfront and historic homes in St. Clair deserve a cleanout crew that thinks before moving heavy pieces through tight halls. Junk Command handles inherited houses, move-outs, garages, basements, and whole-property jobs with that in mind.",
      "Landlords and realtors also call when a property needs to be empty and presentable. If the contents are more than a few bulky items, we treat it as a coordinated cleanout rather than a one-item haul.",
    ],
    midCtaTitle: "Got Junk in St. Clair?",
    midCtaDescription:
      "Estate furniture, a packed garage, or appliances that need to leave before showings — send photos and we will quote the St. Clair job.",
    nearbySlugs: [
      "marysville",
      "port-huron",
      "fort-gratiot",
      "kimball-township",
      "marine-city",
    ],
    extraSections: [
      {
        heading: "Helping parents downsize in St. Clair",
        body: [
          "Helping a parent leave a riverfront or neighborhood house in St. Clair? Start with [senior downsizing](/senior-transition). Whole-house jobs after a death or listing are an [estate cleanout](/estate-cleanout). A locker that still holds overflow is a [storage unit cleanout](/storage-unit-cleanout).",
          "Families who live out of town can send walkthrough photos or a short video. Junk Command quotes from that, then coordinates access with a local relative, realtor, or facility staff. Pricing is quoted after we see the job. You approve the number before we load.",
        ],
      },
    ],
    faqs: [
      {
        question: "How much does junk removal cost in St. Clair?",
        answer:
          "Volume and access drive the price. Riverfront parking or long carries can affect the quote. Photos of the items and the path outside help us get it right.",
      },
      {
        question: "Will you protect floors and trim in older homes?",
        answer:
          "Yes. We plan the route, protect doorways when needed, and confirm what stays before the first piece moves. That matters in historic and riverfront homes.",
      },
      {
        question: "Can you empty a house before it goes on the market?",
        answer:
          "Yes. Pre-listing and estate cleanouts are a regular part of our St. Clair work. We can remove furniture, appliances, and miscellaneous contents in one visit or by load if the house is full.",
      },
      {
        question: "Do I have to move items to the driveway?",
        answer:
          "No. Full-service means we come to the items when they are safely accessible.",
      },
      {
        question: "How do I book?",
        answer:
          "Send photos through the free estimate form or text 810-242-0429. We confirm pricing before we load.",
      },
      {
        question: "Does the City of St. Clair pick up bulky items?",
        answer:
          "The city has a bulky-item program through its waste contractor for furniture and many appliances that follow current rules. Construction materials and hazardous waste generally are not accepted. Confirm with the city or its hauler. Call Junk Command for whole-house cleanouts, remodel debris, or items still inside.",
      },
    ],
    images: buildLocationImages(
      "St. Clair",
      "the St. Clair River towns",
      "waterfront",
    ),
  },
  {
    slug: "marine-city",
    name: "Marine City",
    county: "St. Clair County",
    regionId: "blue-water",
    layout: "gallery",
    eyebrow: "Downriver from Port Huron",
    metaTitle: "Marine City Junk Removal | St. Clair River Town | Junk Command",
    metaDescription:
      "Junk removal in Marine City, MI for historic river homes, Broadway storefronts, and cottages. About 20–25 minutes from Port Huron. Free photo estimate. 810-242-0429.",
    h1: "Junk Removal in Marine City Along the St. Clair River",
    heroIntro:
      "Marine City is a compact river town with older houses, tight downtown streets, and cottages that do not forgive a sloppy haul. Junk Command comes down from Port Huron to carry furniture, appliances, and cleanout debris out of the building — not leave it stacked on Water Street.",
    localIntro: [
      "Marine City sits on the St. Clair River south of St. Clair, with Broadway, Water Street, and the M-29 corridor shaping how a truck actually gets to the house. Historic homes, the arts-district blocks, ferry-area traffic, and neighborhoods that stretch west from the river all share the same constraint: narrow streets, older stairs, and not much room for a messy curb pile. That is the work we plan for, not a surprise on arrival.",
      "The drive from our Port Huron base is about 20 to 25 minutes in ordinary traffic, following the river towns rather than looping through Detroit. We treat Marine City as a natural stop on the same lower-river route as [St. Clair](/service-areas/st-clair) and [Marysville](/service-areas/marysville). It is not a long-haul appointment, and it is not a claim that we keep a shop on Broadway. We are a service-area crew. The truck comes to you.",
      "Housing here is mixed in a specifically river-town way. There are compact lots with porches and steep basement stairs, cottages that fill up after a busy season, rental interiors that turn over with leftover mattresses, and small downtown spaces where fixtures and boxed clutter have nowhere to go. A sofa through a tight entry, a dead refrigerator in a galley kitchen, or a garage that has become winter storage are the usual Marine City calls.",
      "Jobs we actually do here include [furniture removal](/furniture-removal) through older doorways, [appliance removal](/appliance-removal) after a delivery crew leaves the old unit, [garage cleanouts](/garage-cleanout) before the stall has to become parking again, and [estate cleanouts](/estate-cleanout) when an inherited river house needs to be empty. Patio sets, cottage mattresses, and mixed household junk ride on the same load when they fit the truck. Light [construction debris](/construction-debris-removal) can come along after a small remodel if it is mixed, non-hazardous, and already on the property.",
      "Pricing is the same published model as the rest of the site. Curbside Command starts at $99 when qualifying items are already outside and ready to load. Full-service Command starts at $129 when we come inside and carry items out. Larger cottage or whole-house piles are quoted by how much space they take in the truck. Photos of the items, the stairs, and the parking get you a confirmed range. You approve the number before we load.",
      "Summer traffic on M-29 and the ferry-area blocks near Water Street change how we stage a truck. Tell us if the pickup is downtown versus west of the river corridor so we do not plan the wrong parking. We are not a Broadway storefront. We roll down from Port Huron, load, and leave the curb clean.",
      "We aim to offer same-day or next-day service whenever our schedule allows. Appointments are booked on a first-come, first-served basis. Call or text 810-242-0429 or use the free estimate form on this page. We also run [Port Huron](/service-areas/port-huron) and upriver stops on the same map.",
    ],
    localContext: {
      municipality:
        "City of Marine City, St. Clair County, at the confluence of the St. Clair and Belle rivers.",
      neighborhoods:
        "Broadway and Water Street shape downtown. Neighborhoods stretch west from the river along the M-29 corridor, with compact lots, older stairs, and cottages rather than a suburban subdivision grid.",
      landmarks:
        "The Bluewater Ferry runs between Marine City and Sombra, Ontario, from the Water Street riverfront. Historic downtown Broadway is the walkable commercial strip.",
      disposal:
        "Marine City contracts residential garbage, recycling, and yard waste. Bulky appliances and large goods typically have to be arranged with the city’s contractor rather than left with regular bags. Construction debris and whole-cottage cleanouts are outside that program. Confirm current rules with the city. County disposal is Smiths Creek Landfill.",
    },
    featuredServiceSlugs: [...SERVICE_PRESETS.waterfront],
    servicesIntro:
      "Typical Marine City loads are sofas, mattresses, refrigerators, washers, patio furniture after a windy stretch, basement boxes, and garage overflow. [Hot tub removal](/hot-tub-removal) comes up on river lots when a dead spa is blocking a deck. A single appliance is still worth a call if you do not want to walk it down porch steps yourself.",
    cleanoutHeading: "River-Town Cleanouts, Not Curbside Piles",
    cleanoutBody: [
      "Seasonal properties and inherited houses in Marine City often need more than a one-item haul. Cottages collect mattresses, extra furniture, and garage shelves that never got sorted. Downtown rentals need leftover contents gone before the next showing. Junk Command can clear rooms, garages, and basements in one coordinated visit so the property is actually usable or listable after we leave.",
      "Small Broadway and Water Street businesses also call for fixtures and leftover remodel debris when it is mixed with household junk and can be loaded without a dumpster sitting in a customer parking space. Send photos of the room, the stairs, and where the truck can sit. We will tell you whether it is a short stop or a dedicated cleanout.",
    ],
    midCtaTitle: "Got Junk in Marine City?",
    midCtaDescription:
      "Cottage furniture, a packed garage, or an inherited river house — send photos and we will quote the Marine City job before we roll down from Port Huron.",
    nearbySlugs: ["st-clair", "marysville", "port-huron", "smiths-creek"],
    extraSections: [
      {
        heading: "Senior move-outs in Marine City",
        body: [
          "Helping a parent leave a river house or cottage in Marine City? Start with [senior downsizing](/senior-transition). Whole-house jobs after a death or listing are an [estate cleanout](/estate-cleanout). A locker that still holds overflow is a [storage unit cleanout](/storage-unit-cleanout).",
          "Families who live out of town can send walkthrough photos or a short video. Junk Command quotes from that, then coordinates access with a local relative, realtor, or facility staff. Pricing is quoted after we see the job. You approve the number before we load.",
        ],
      },
    ],
    faqs: [
      {
        question: "How far is Marine City from your Port Huron base?",
        answer:
          "About 20 to 25 minutes in ordinary traffic, down the river corridor. Marine City is a regular lower-river stop, not a special long-distance trip.",
      },
      {
        question: "Can you work downtown with limited parking?",
        answer:
          "Yes. Mention tight streets, alley access, or ferry-area congestion when you send photos so we can plan staging. We do not leave a messy pile on Broadway.",
      },
      {
        question: "Do you clean out cottages and seasonal homes?",
        answer:
          "Yes. Cottage turnovers — mattresses, furniture, appliances, and garage items — are a common Marine City request around seasonal changes.",
      },
      {
        question: "How is junk removal priced in Marine City?",
        answer:
          "By volume and access. Curbside starts at $99 when items are already outside. Full-service starts at $129 when we carry items out. Older stairs and long carries can affect a larger quote. Photos confirm the number before we load.",
      },
      {
        question: "Do I have to move everything to the curb?",
        answer:
          "No. If items are safely accessible, we remove them from rooms, basements, garages, and porches.",
      },
      {
        question: "How soon can you schedule Marine City?",
        answer:
          "Marine City is on our river-town route south of Port Huron. We aim to offer same-day or next-day service whenever our schedule allows. Appointments are booked on a first-come, first-served basis.",
      },
      {
        question: "Does Marine City pick up bulky appliances with regular trash?",
        answer:
          "Usually no — bulky appliances and large goods typically have to be arranged with the city’s contracted hauler rather than left with regular bags. Confirm current rules with Marine City. Call Junk Command when you want items carried out of the house this week, or when the load is a cottage or garage cleanout.",
      },
    ],
    images: buildLocationImages(
      "Marine City",
      "the lower St. Clair River towns",
      "waterfront",
    ),
  },
  {
    slug: "algonac",
    name: "Algonac",
    county: "St. Clair County",
    regionId: "blue-water",
    layout: "editorial",
    eyebrow: "Serving Algonac",
    metaTitle: "Junk Removal Algonac, MI | St. Clair River | Junk Command",
    metaDescription:
      "Junk removal in Algonac on the lower St. Clair River. Canal homes, furniture, appliances, and cottage cleanouts. Free photo estimate. Call 810-242-0429.",
    h1: "Junk Removal in Algonac on the St. Clair River",
    introHeading: "Lower river town on M-29",
    heroIntro:
      "Junk Command provides junk removal in Algonac, a St. Clair County river town south of Marine City. Send photos of the furniture, appliances, garage or cottage items, or hot tub you need hauled. You approve the price before we load.",
    localIntro: [
      "Algonac sits on the lower St. Clair River in St. Clair County, along M-29, south of [Marine City](/service-areas/marine-city). The town has year-round homes and seasonal places near the river and canals, so parking, decks, and the path from the house to the truck are useful details to include with your photos.",
      "Junk Command is based in Port Huron and serves Algonac as a lower-river service-area stop, not a local storefront. We haul household furniture, mattresses, appliances, boxed clutter, and garage overflow. [Furniture removal](/furniture-removal) and [appliance removal](/appliance-removal) can usually share one visit. Larger piles are a [garage cleanout](/garage-cleanout) or [property cleanout](/property-cleanout). A spa is [hot tub removal](/hot-tub-removal).",
      "Pricing is the same published model as the rest of the site: Curbside Command starts at $99 when qualifying items are already outside, full-service Command starts at $129 when we carry items out, and larger loads are quoted by truck volume. Nearby indexed pages include [Marine City](/service-areas/marine-city), [St. Clair](/service-areas/st-clair), and [Port Huron](/service-areas/port-huron).",
    ],
    localContext: {
      municipality:
        "City of Algonac, St. Clair County, Michigan, on the lower St. Clair River and M-29, south of Marine City.",
      neighborhoods:
        "Homes and seasonal places near the river, canals, and M-29. Tell us about parking, a deck, or a long carry when you send photos.",
      landmarks:
        "Algonac is commonly described by the St. Clair River, the M-29 corridor, and its place on the route south of Marine City. If a road or landmark helps us find the property, include it with the photos.",
      disposal:
        "City curbside programs have their own bulk rules. Items still inside, cottage or garage cleanouts, appliances, and hot tubs are the jobs Junk Command quotes from photos.",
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
      "Algonac pickups are quoted for [furniture removal](/furniture-removal), [appliance removal](/appliance-removal), [garage cleanouts](/garage-cleanout), [property cleanouts](/property-cleanout), and [hot tub removal](/hot-tub-removal).",
    cleanoutHeading: "Garage, Cottage, and Property Cleanouts",
    cleanoutBody: [
      "If a garage, cottage, or house needs more than a few bulky items removed, send photos of each area and the path to the truck. We quote by volume and access, and you approve the price before we load.",
      "We haul what you want gone and leave the space broom-clean. We do not do repairs or deep cleaning.",
    ],
    midCtaTitle: "Need Junk Gone in Algonac?",
    midCtaDescription:
      "Send photos of the items and the path out. Junk Command will quote an Algonac pickup before we load.",
    nearbySlugs: [
      "marine-city",
      "st-clair",
      "new-baltimore",
      "chesterfield",
      "port-huron",
    ],
    extraSections: [
      {
        heading: "Canal lots, decks, and a truck that has to park",
        body: [
          "Algonac canal and riverfront homes often mean a deck, a narrow drive, and a long carry to M-29. Those details belong in the photos. We serve Algonac as a lower-river stop south of Marine City, not as a local shop.",
          "Seasonal places and year-round houses use the same quote: volume plus access. We aim to offer same-day or next-day service whenever our schedule allows. Appointments are booked on a first-come, first-served basis. You approve the price before we load.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do you serve canal and riverfront homes in Algonac?",
        answer:
          "Yes, we serve Algonac as a service area. Tell us about parking, decks, and whether a truck can get close so we can plan the carry from the photos.",
      },
      {
        question: "How much does junk removal cost in Algonac?",
        answer:
          "Volume and access set the price. Curbside Command starts at $99. Full-service Command starts at $129. You approve the price before we load.",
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
      "Algonac",
      "the St. Clair River",
      "waterfront",
    ),
  },
  {
    slug: "new-baltimore",
    name: "New Baltimore",
    county: "Macomb County",
    regionId: "blue-water",
    layout: "split",
    eyebrow: "Serving New Baltimore",
    metaTitle:
      "Junk Removal New Baltimore, MI | Free Photo Quote | Junk Command",
    metaDescription:
      "Junk removal in New Baltimore and Anchor Bay, Macomb County. Furniture, appliances, garage and estate cleanouts. Text photos for a price you approve before we load. 810-242-0429.",
    h1: "Junk Removal in New Baltimore, MI (Anchor Bay)",
    introHeading: "Washington Street, 23 Mile, and Anchor Bay",
    heroIntro:
      "Junk Command provides junk removal in New Baltimore, a Macomb County city on Anchor Bay. Send photos of the furniture, appliances, garage items, or hot tub you need hauled. You approve the price before we load.",
    localIntro: [
      "New Baltimore sits on the north shore of Anchor Bay (Lake St. Clair) in Macomb County. Downtown runs along Washington Street toward the water, and 23 Mile Road connects the city with I-94. Waterfront streets, downtown blocks, and inland neighborhoods all have different parking and carry paths, so those details help when you send photos.",
      "Junk Command is based in Port Huron and serves New Baltimore as a scheduled service-area stop, not a local storefront. We haul household furniture, mattresses, appliances, boxed clutter, and garage overflow. [Furniture removal](/furniture-removal) and [appliance removal](/appliance-removal) can usually share one visit. Larger jobs are a [garage cleanout](/garage-cleanout), [property cleanout](/property-cleanout), or [estate cleanout](/estate-cleanout). A spa is [hot tub removal](/hot-tub-removal).",
      "Pricing is the same published model as the rest of the site: Curbside Command starts at $99 when qualifying items are already outside, full-service Command starts at $129 when we carry items out, and larger loads are quoted by truck volume. You approve the number before we load. Nearby indexed pages include [Algonac](/service-areas/algonac), [Marine City](/service-areas/marine-city), [Richmond](/service-areas/richmond), and [St. Clair](/service-areas/st-clair).",
    ],
    localContext: {
      municipality:
        "City of New Baltimore, Macomb County, Michigan, on the north shore of Anchor Bay (Lake St. Clair), with downtown along Washington Street and access to I-94 at 23 Mile Road.",
      neighborhoods:
        "Downtown blocks around Washington Street, waterfront streets along Anchor Bay, and inland neighborhoods toward 23 Mile Road. Tell us about parking, a long carry, or stairs when you send photos.",
      landmarks:
        "Well-known markers include Anchor Bay, downtown Washington Street, and Walter and Mary Burke Park on the waterfront. If a road or landmark helps us find the property, include it with the photos.",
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
      "New Baltimore pickups are quoted for [furniture removal](/furniture-removal), [appliance removal](/appliance-removal), [garage cleanouts](/garage-cleanout), [property cleanouts](/property-cleanout), and [hot tub removal](/hot-tub-removal).",
    cleanoutHeading: "Property, Rental, and Garage Cleanouts",
    cleanoutBody: [
      "If a house, rental, or garage needs more than a few bulky items removed, send photos of each area and the path to the truck. We quote by volume and access, and you approve the price before we load.",
      "We haul what you want gone and leave the space broom-clean. We do not do repairs or deep cleaning.",
    ],
    midCtaTitle: "Need Junk Gone in New Baltimore?",
    midCtaDescription:
      "Send photos of the items and the path out. Junk Command will quote a New Baltimore pickup before we load.",
    nearbySlugs: [
      "chesterfield",
      "algonac",
      "richmond",
      "lenox-township",
      "marine-city",
    ],
    extraSections: [
      {
        heading: "Downtown waterfront vs inland toward 23 Mile",
        body: [
          "Downtown New Baltimore along Washington Street and the waterfront streets toward Walter and Mary Burke Park have tight parking and longer carries from the water. Inland neighborhoods toward 23 Mile and I-94 look more like ordinary suburban Macomb. Tell us which when you send photos.",
          "We schedule New Baltimore with Chesterfield as an Anchor Bay / northeastern Macomb route from Port Huron. We aim to offer same-day or next-day service whenever our schedule allows. Appointments are booked on a first-come, first-served basis. You approve the price before we load.",
        ],
      },
      {
        heading: "Helping parents downsize in New Baltimore",
        body: [
          "Helping a parent move into assisted living or a smaller home in New Baltimore? Start with [senior downsizing](/senior-transition). Whole-house jobs after a death or listing are an [estate cleanout](/estate-cleanout). A locker that still holds overflow is a [storage unit cleanout](/storage-unit-cleanout).",
          "Families who live out of town can send walkthrough photos or a short video. Junk Command quotes from that, then coordinates access with a local relative, realtor, or facility staff. Pricing is quoted after we see the job. You approve the number before we load.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do you serve downtown and waterfront homes in New Baltimore?",
        answer:
          "Yes, we serve New Baltimore as a service area. Tell us about parking, stairs, or a long carry so we can plan the visit from the photos.",
      },
      {
        question: "How much does junk removal cost in New Baltimore?",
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
      "New Baltimore",
      "Anchor Bay",
      "waterfront",
    ),
  },
  {
    slug: "chesterfield",
    name: "Chesterfield",
    county: "Macomb County",
    regionId: "blue-water",
    layout: "gallery",
    eyebrow: "Chesterfield Township · Anchor Bay",
    metaTitle:
      "Junk Removal Chesterfield, MI | Free Photo Quote | Junk Command",
    metaDescription:
      "Junk removal in Chesterfield Township, Macomb County. Furniture, appliances, garage and estate cleanouts. Text photos for a price you approve first. 810-242-0429.",
    h1: "Junk Removal in Chesterfield Township, MI",
    heroIntro:
      "Junk Command provides junk removal in Chesterfield Charter Township, Macomb County — subdivisions, condos, and Anchor Bay shoreline homes. Send photos. You approve the price before we load.",
    introHeading: "23 Mile, Gratiot, and the Anchor Bay shore",
    localIntro: [
      "Chesterfield Charter Township is in eastern Macomb County. ZIP codes are 48047 and 48051. The township’s official site describes a waterfront community along Anchor Bay and Lake St. Clair, with retail concentrated around 23 Mile Road and Gratiot, and more options along Hall Road at I-94. Fire Station 3 is at 33991 23 Mile Road (48047); Fire Station 1 is at 26001 22 Mile Road (48051). Municipal offices are at 47275 Sugarbush Road (chesterfieldtwp.org).",
      "Anchor Bay shapes the southeastern part of the township — docks, marine businesses, and shoreline streets off Jefferson Avenue. Inland, 23 Mile Road (M-29 on the state trunk) and Gratiot are the corridors people use to describe a subdivision. Chesterfield is bordered north by Lenox Township and [New Haven](/service-areas/new-haven), east by Ira Township in St. Clair County and [New Baltimore](/service-areas/new-baltimore), south by Harrison Township, and west by Macomb Township.",
      "Junk Command is based in Port Huron. Chesterfield is a scheduled northeastern Macomb stop with New Baltimore and Richmond — not a local shop on Gratiot. There is no Chesterfield office. We aim to offer same-day or next-day service whenever our schedule allows. Appointments are booked on a first-come, first-served basis.",
      "Typical jobs: waterfront patio sets and garage tear-outs after a remodel, HOA-street furniture after a move, a refrigerator a delivery crew will not take, and estate contents. [Furniture removal](/furniture-removal) and [appliance removal](/appliance-removal) share a visit. Larger jobs are a [garage cleanout](/garage-cleanout), [property cleanout](/property-cleanout), or [estate cleanout](/estate-cleanout). A spa is [hot tub removal](/hot-tub-removal).",
      "Pricing is the published model: curbside from $99, full-service from $129, larger loads by volume, approved before we load. Nearby pages include [New Baltimore](/service-areas/new-baltimore), [Lenox & Ray Township](/service-areas/lenox-township), [Richmond](/service-areas/richmond), and [New Haven](/service-areas/new-haven).",
    ],
    localContextHeading: "Township, shoreline, and the 23 Mile corridor",
    localContext: {
      municipality:
        "Chesterfield Charter Township, Macomb County. ZIPs 48047 and 48051. Offices at 47275 Sugarbush Road (chesterfieldtwp.org).",
      neighborhoods:
        "Anchor Bay shoreline streets off Jefferson Avenue; subdivision and condo streets inland toward 23 Mile Road and Gratiot; commercial stretches at 23 Mile & Gratiot and Hall Road at I-94.",
      landmarks:
        "Anchor Bay / Lake St. Clair shoreline; 23 Mile Road (M-29); Gratiot Avenue; Brandenburg Park at 50050 Jefferson Avenue; Webber Paddle Park on Jefferson. Harrison Township is south of the township — it does not have its own Junk Command page yet.",
      disposal:
        "Chesterfield Township contracts residential garbage, recycling, and yard waste with Priority Waste ([Garbage Collection](https://www.chesterfieldtwp.org/427/Garbage-Collection)). Confirm current set-out rules with the township or Priority Waste. Construction debris, full basement or garage cleanouts, and items still inside the house are why people call a junk hauler. Junk Command is not the municipal hauler.",
    },
    featuredServiceSlugs: [
      "furniture-removal",
      "appliance-removal",
      "garage-cleanout",
      "estate-cleanout",
      "hot-tub-removal",
      "property-cleanout",
    ],
    servicesHeading: "Shoreline, subdivision, and garage hauling",
    servicesIntro:
      "Chesterfield pickups are quoted for [furniture removal](/furniture-removal), [appliance removal](/appliance-removal), [garage cleanouts](/garage-cleanout), [property cleanouts](/property-cleanout), and [hot tub removal](/hot-tub-removal).",
    extraSections: [
      {
        heading: "When the township cart is not enough",
        body: [
          "If a sofa is already at the curb and it fits the township’s contracted hauler rules, that program may be the cheaper path — check the current Priority Waste guide. Call Junk Command when the pile is still in the garage, bigger than a handful of bulky items, includes a hot tub, or you need a confirmed photo quote and a scheduled crew instead of waiting on a cart day.",
          "Waterfront lots add soft yards, deck steps, and narrow Jefferson parking. HOA streets add loading rules. Send those details with the photos so the quote matches the carry.",
        ],
      },
      {
        heading: "Senior downsizing in Chesterfield Township",
        body: [
          "Helping a parent leave a subdivision, condo, or shoreline home in Chesterfield? Start with [senior downsizing](/senior-transition). Whole-house jobs after a death or listing are an [estate cleanout](/estate-cleanout). A locker that still holds overflow is a [storage unit cleanout](/storage-unit-cleanout).",
          "Families who live out of town can send walkthrough photos or a short video. Junk Command quotes from that, then coordinates access with a local relative, realtor, or facility staff. Pricing is quoted after we see the job. You approve the number before we load.",
        ],
      },
    ],
    cleanoutHeading: "Garage, waterfront, and whole-house cleanouts",
    cleanoutBody: [
      "If a house, condo, or garage needs more than a few bulky items removed, send photos of each area and the path to the truck. We quote by volume and access, and you approve the price before we load.",
      "We haul what you want gone and leave the space broom-clean. We do not do repairs or deep cleaning.",
    ],
    midCtaTitle: "Need Junk Gone in Chesterfield?",
    midCtaDescription:
      "Send photos of the items and the path out. Junk Command will quote a Chesterfield Township pickup before we load.",
    nearbySlugs: [
      "new-baltimore",
      "richmond",
      "lenox-township",
      "new-haven",
      "clinton-township",
    ],
    nearbyHeading: "Anchor Bay and county-line neighbors",
    mapHeading: "Chesterfield Township on the map",
    faqs: [
      {
        question: "Do you serve Chesterfield Township or only New Baltimore?",
        answer:
          "Both. Chesterfield Charter Township and the City of New Baltimore are separate municipalities. Use this page for a Chesterfield address.",
      },
      {
        question: "Is this the township trash service?",
        answer:
          "No. Chesterfield Township’s contracted hauler is Priority Waste. Junk Command is a junk removal company based in Port Huron. We haul furniture, appliances, garage and estate cleanouts, and piles that will not fit a regular bulk set-out.",
      },
      {
        question: "How much does junk removal cost in Chesterfield?",
        answer:
          "Volume and access set the price. Curbside Command starts at $99. Full-service Command starts at $129. You approve the price before we load.",
      },
      {
        question: "Do you follow HOA and condo loading rules?",
        answer:
          "Share association rules, gate codes, or loading-zone limits with your photos so we can plan a clean stop.",
      },
      {
        question: "How do I get a quote?",
        answer:
          "Use the free estimate form on this page or text photos to 810-242-0429.",
      },
    ],
    images: buildLocationImages(
      "Chesterfield",
      "northeastern Macomb County",
      "urban",
    ),
  },
];
