/**
 * Content for the /hot-tub-removal page (photos, process, inclusions, areas, FAQ).
 * Photos are real job photos from hottubremovalmi.com (Hot Tub Removal MI),
 * copied into /public/images/hot-tub. No stock or AI images.
 * FAQ sources: hottubremovalmi.com FAQ draft + the previous Junk Command hot tub FAQ.
 */

export const HOT_TUB_PATH = "/hot-tub-removal";

export const HOT_TUB_HERO_IMAGE = "/images/hot-tub/hot-tub-before-removal.webp";
export const HOT_TUB_HERO_ALT =
  "Covered hot tub on a concrete patio with wooden steps, before removal";
export const HOT_TUB_OG_IMAGE = "/images/og/hot-tub-removal.jpg";

export const HOT_TUB_PHOTOS = [
  {
    step: "01",
    label: "Before",
    caption: "Tub in place, access still open around it.",
    src: "/images/hot-tub/hot-tub-before-removal.webp",
    alt: "Covered hot tub with wooden steps on a concrete patio next to an evergreen hedge, before removal",
    width: 1200,
    height: 900,
  },
  {
    step: "02",
    label: "Removal",
    caption: "Shell and components come apart on site.",
    src: "/images/hot-tub/hot-tub-teardown-in-progress.webp",
    alt: "Hot tub with its cabinet panels cut away, exposing insulation and interior components, while a crew member works beside it",
    width: 810,
    height: 1080,
  },
  {
    step: "03",
    label: "Cleanup",
    caption: "Work area cleared of the tub and loose debris.",
    src: "/images/hot-tub/hot-tub-pad-cleared-after-removal.webp",
    alt: "Empty concrete pad where the hot tub stood, with a crew member scraping the surface clean",
    width: 810,
    height: 1080,
  },
  {
    step: "04",
    label: "Haul",
    caption: "Pieces loaded and taken off the property.",
    src: "/images/hot-tub/hot-tub-loaded-on-trailer-for-haul-away.webp",
    alt: "Cut-up hot tub shell strapped onto a utility trailer behind a pickup truck in a driveway",
    width: 810,
    height: 1080,
  },
] as const;

export const HOT_TUB_PROCESS = [
  {
    title: "Call or text photos",
    description:
      "Tell us the size of the tub, whether it is above ground or set into a deck, and how a truck can get close. Photos of the tub, the gate, and the path out are the fastest way to a quote.",
  },
  {
    title: "Plan the visit",
    description:
      "We confirm a day that fits the property. Gates, stairs, and tight side yards are the details that shape the plan, so mention them up front. Please have power and plumbing disconnected before your appointment.",
  },
  {
    title: "Take it apart",
    description:
      "The cabinet and shell are broken down on site so the pieces can move through the available path.",
  },
  {
    title: "Haul it and clear the space",
    description:
      "The work area is cleared and the material is loaded and hauled away. You are left with the space the tub used to occupy.",
  },
];

export const HOT_TUB_PREP =
  "Please have power and plumbing disconnected before your appointment.";

export const HOT_TUB_INCLUDED = [
  {
    title: "Cut-up",
    description:
      "A hot tub shell is large and heavy, so it is typically cut into pieces where it sits so it can leave through the gate, steps, or side yard.",
  },
  {
    title: "Haul-away",
    description:
      "Junk Command loads the pieces and hauls them off the property, along with the loose debris from the teardown.",
  },
  {
    title: "Disposal",
    description:
      "Metal from pumps, heaters, and frames is recycled when a facility accepts it. Acrylic shells, foam, and cabinet pieces are usually bulky waste and go to proper disposal.",
  },
];

export const HOT_TUB_NOT_INCLUDED =
  "Removing the hot tub does not include the concrete pad, a deck, or a built-in surround unless we talk about it before the visit. Tell us if you want that work quoted too.";

/** Featured coverage towns, each linked to its Junk Command city page. */
export const HOT_TUB_ANCHOR_AREAS = [
  {
    id: "clinton-township",
    name: "Clinton Township",
    detail: "Clinton Township, Macomb County",
    jcPath: "/service-areas/clinton-township" as string | null,
  },
  {
    id: "lapeer",
    name: "Lapeer",
    detail: "Lapeer, Lapeer County",
    jcPath: "/service-areas/lapeer" as string | null,
  },
  {
    id: "burton",
    name: "Burton",
    detail: "Burton, Genesee County",
    jcPath: "/service-areas/burton" as string | null,
  },
  {
    id: "grand-blanc",
    name: "Grand Blanc",
    detail: "Grand Blanc, Genesee County",
    jcPath: "/service-areas/grand-blanc" as string | null,
  },
  {
    id: "marine-city",
    name: "Marine City",
    detail: "Marine City, St. Clair County",
    jcPath: "/service-areas/marine-city" as string | null,
  },
  {
    id: "algonac",
    name: "Algonac",
    detail: "Algonac, St. Clair County",
    jcPath: "/service-areas/algonac" as string | null,
  },
  {
    id: "lexington",
    name: "Lexington",
    detail: "Lexington, Sanilac County",
    jcPath: "/service-areas/lexington" as string | null,
  },
  {
    id: "port-sanilac",
    name: "Port Sanilac",
    detail: "Port Sanilac, Sanilac County",
    jcPath: "/service-areas/port-sanilac" as string | null,
  },
  {
    id: "marysville",
    name: "Marysville",
    detail: "Marysville, St. Clair County",
    jcPath: "/service-areas/marysville" as string | null,
  },
  {
    id: "st-clair",
    name: "St. Clair",
    detail: "St. Clair, St. Clair County",
    jcPath: "/service-areas/st-clair" as string | null,
  },
  {
    id: "port-huron",
    name: "Port Huron",
    detail: "Port Huron, St. Clair County",
    jcPath: "/service-areas/port-huron" as string | null,
  },
  {
    id: "smiths-creek",
    name: "Smiths Creek",
    detail: "Smiths Creek, St. Clair County",
    jcPath: "/service-areas/smiths-creek" as string | null,
  },
  {
    id: "memphis",
    name: "Memphis",
    detail: "Memphis, Macomb and St. Clair Counties",
    jcPath: "/service-areas/memphis" as string | null,
  },
  {
    id: "richmond",
    name: "Richmond",
    detail: "Richmond, Macomb and St. Clair Counties",
    jcPath: "/service-areas/richmond" as string | null,
  },
  {
    id: "new-baltimore",
    name: "New Baltimore",
    detail: "New Baltimore, Macomb County",
    jcPath: "/service-areas/new-baltimore" as string | null,
  },
];

export const HOT_TUB_FAQS = [
  {
    question: "How much does hot tub removal cost?",
    answer:
      "A hot tub is quoted from photos and a short description, not from a flat menu price. Size, how the tub is set, cutting, and the path out of the yard change the job. You approve the number before we cut or load anything. Call 810-242-0429 or text photos to get started.",
  },
  {
    question: "Should I drain the hot tub before removal day?",
    answer:
      "Yes. A tub that is still full of water is much heavier and unsafe to move, and standing water on the path makes the work harder. Empty it and leave the area around it as clear as you can. If the drain valve has failed or you cannot empty it, say so when you call.",
  },
  {
    question: "What should be ready before the crew arrives?",
    answer:
      "Drain the tub and leave the area around it as clear as you can. Please have power and plumbing disconnected before your appointment.",
  },
  {
    question: "How do a gate and a side yard affect hot tub removal?",
    answer:
      "Measure the narrowest opening between the tub and where a truck can park. That usually includes the gate width and any pinch point along the side yard. A wide shell often will not pass through a narrow gate in one piece, so the path decides how the tub is taken apart. Photos of the gate, open and closed, and of the side yard help us plan.",
  },
  {
    question: "What if there are steps, a deck, or a fence around the tub?",
    answer:
      "Steps, decks, and fences change how pieces leave the yard. Tell us if the tub is set into a deck, if stairs are the only way out, and if a fence or gate has to stay closed. We plan the visit around the path you describe, and we will not promise a carry that would damage a weak deck. Mention pets, low branches, and anything else that narrows the walkway.",
  },
  {
    question: "What photos and measurements should I send for a quote?",
    answer:
      "Send photos of the whole tub, the gate or side-yard opening, and any steps, deck, or fence in the way. Add a rough measurement of the gate width and the narrowest point on the path, plus a note on whether the tub is above ground or built into a surround. That is enough to start.",
  },
  {
    question: "Is removal the same as relocating a hot tub?",
    answer:
      "No. Removal means the tub is taken apart on site and the pieces are hauled off the property. Relocation means moving an intact tub to another spot. Tell us which one you need. Junk Command handles removal: the shell comes apart and leaves the property.",
  },
  {
    question: "What happens to the concrete pad?",
    answer:
      "Taking the hot tub away does not include the concrete pad unless that work was discussed ahead of the visit. Many tubs sit on a pad that stays in place after the shell is gone. If you want the pad broken out or hauled, say so when you ask for the quote. Full concrete-pad demolition is a separate scope.",
  },
  {
    question: "Do you remove swim spas and in-ground hot tubs?",
    answer:
      "Above-ground and portable spas are the usual job. Swim spas are larger and quoted case by case. In-ground and semi-in-ground shells and built-in surrounds are heavier and are also quoted from photos.",
  },
  {
    question: "Do I need a permit to remove a hot tub?",
    answer:
      "Hauling a drained above-ground spa is usually a junk-removal job, not a new installation. A permit or association notice is more likely when a deck, surround, or in-ground structure comes out with the tub, and those rules vary by city, township, and HOA. Junk Command does not pull permits, so check with your local office or association if a structure is being demolished.",
  },
  {
    question: "Why is a hot tub usually handled by a hauler instead of set at the curb?",
    answer:
      "A hot tub shell is large and heavy and is typically cut into pieces where it sits and loaded for haul-away. Curbside programs are written for ordinary household bulk and often limit the number, size, or type of items, including construction or demolition material. That is general guidance, not a statement of what your city accepts, so check with your city or its trash hauler before putting anything at the curb.",
  },
  {
    question: "How does the quote and scheduling process work?",
    answer:
      "Call 810-242-0429, text photos, or use the free estimate form. Describe the tub, how a crew gets to it, and anything around it such as a deck, fence, or gate. We use that to plan the visit, then confirm a day that fits the property based on our route and the job.",
  },
];
