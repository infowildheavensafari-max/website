// ─────────────────────────────────────────────────────────────
// SINGLE SOURCE OF TRUTH for business facts, content and prices.
// Items marked TODO must be confirmed by management before launch.
// ─────────────────────────────────────────────────────────────

export const SITE = {
  name: "Wild Heaven Safari",
  fullName: "Wild Heaven Safari Bardiya Resort",
  tagline: "Stay beside the wild heart of Bardiya",
  url: "https://www.wildheavensafari.com", // TODO: confirm final domain
  // Numbers taken from the property's entrance signboard.
  phones: ["+977 976-1203836", "+977 984-1698817"],
  whatsapp: import.meta.env.VITE_WHATSAPP_NUMBER || "9779761203836", // TODO: confirm which number is on WhatsApp
  email: "info@wildheavensafari.com", // TODO: confirm real email
  address: "Thakurbaba-9, Betahani, Bardiya, Nepal",
  park: "Bardiya National Park",
  mapQuery: "Wild Heaven Safari Bardiya Resort Thakurbaba Betahani Bardiya Nepal",
  social: { facebook: "", instagram: "" }, // TODO
  checkIn: "To be confirmed", // TODO
  checkOut: "To be confirmed", // TODO
};

export const IMG = {
  hero: { src: "/images/front-elephant-mural.webp", sm: "/images/front-elephant-mural-sm.webp", alt: "Wild Heaven Safari Bardiya Resort building with balconies and a hand-painted elephant mural" },
  garden: { src: "/images/garden-gazebo.webp", sm: "/images/garden-gazebo-sm.webp", alt: "Resort building with tiger emblem, deer and park-map murals, and red-roofed garden gazebos" },
  cabins: { src: "/images/cabins.webp", sm: "/images/cabins-sm.webp", alt: "Red-brick cabin and staff cabin at sunset in the resort grounds" },
  sign: { src: "/images/entrance-sign.webp", sm: "/images/entrance-sign-sm.webp", alt: "Wild Heaven Safari Bardiya Resort entrance signboard surrounded by bamboo" },
  logo: { src: "/images/logo.webp", alt: "Wild Heaven Safari Bardiya Resort logo featuring a tiger, jeep and elephant" },
};

export const GALLERY = [
  { ...IMG.hero, caption: "Front of the resort with its elephant mural", cat: "Property" },
  { ...IMG.garden, caption: "Tiger emblem, wildlife murals and garden gazebos", cat: "Property" },
  { ...IMG.cabins, caption: "Brick cabin and staff cabin", cat: "Grounds" },
  { ...IMG.sign, caption: "The entrance on the road to the resort", cat: "Arrival" },
];

// NOTE: rates intentionally NOT published. The report requires one confirmed rate
// source. Set `rate` (e.g. "NPR 2,500 / room / night") once approved by management.
export const ROOMS = [
  {
    id: "standard",
    name: "Standard Room",
    blurb: "Rooms on the upper floors open onto shared balconies with seating, looking out over the garden and the tree line.",
    features: ["Private balcony access", "Garden and forest outlook", "Rooftop terrace in the building", "Upper-floor options"],
    capacity: "Occupancy confirmed on enquiry", // TODO
    rate: null, // TODO confirm
    image: IMG.hero,
  },
  {
    id: "group",
    name: "Dormitory & Group Stays",
    blurb: "Arrangements for groups, schools, researchers and tour parties, with a conference hall on the ground floor.",
    features: ["Group arrangements", "Conference hall on site", "Garden gazebos for gatherings", "Custom itineraries"],
    capacity: "Group capacity confirmed on enquiry", // TODO
    rate: null, // TODO confirm
    image: IMG.garden,
  },
];

export const FACILITIES = [
  { t: "Balcony rooms", d: "Open-air balconies with seating on the guest floors." },
  { t: "Garden gazebos", d: "Red-roofed pavilions set in landscaped grounds." },
  { t: "Conference hall", d: "A ground-floor hall for meetings and group briefings." },
  { t: "Rooftop terrace", d: "Open roof level above the guest floors." },
  { t: "Guest restrooms", d: "Signed public restrooms in the grounds." },
  { t: "Safari arrangements", d: "Jeep and walking safaris organised with licensed local partners." },
];

export const EXPERIENCES = [
  {
    slug: "jeep-safari",
    name: "Jeep Safari",
    short: "Explore the park's forests and grasslands by open jeep with a local guide.",
    duration: "Half-day or full-day, confirmed on enquiry",
    body: [
      "A jeep safari is the most popular way to cover distance inside Bardiya National Park, moving between sal forest, riverbanks and open grassland where wildlife is often active at dawn and dusk.",
      "Wild Heaven Safari helps arrange your safari with experienced local guides and licensed partners. Timings, park permits and vehicle arrangements are confirmed when we reply to your enquiry.",
    ],
    includes: ["Guide and vehicle arranged through local partners", "Briefing before departure", "Timing advice based on season"],
    notes: ["Park entry fees and permits may be charged separately", "Wildlife sightings are never guaranteed", "Services are provided with local safari operators"],
    image: IMG.hero,
  },
  {
    slug: "walking-safari",
    name: "Walking Safari",
    short: "A slower, guided walk to notice tracks, birds and the small details of the forest.",
    duration: "Confirmed on enquiry",
    body: [
      "Guided walks reveal what a vehicle passes by: pugmarks in the sand, bird calls, plants and the rhythm of the forest. Walks are led by trained guides who follow park rules and safety practice.",
      "Suitability depends on season, park regulations and your group. Tell us about fitness and age of travellers when you enquire.",
    ],
    includes: ["Trained local guide", "Safety briefing", "Route chosen for season and conditions"],
    notes: ["Closed-toe shoes and neutral clothing recommended", "Park rules apply at all times", "Availability depends on park regulations"],
    image: IMG.garden,
  },
];

export const ACTIVITY_OPTIONS = ["Jeep safari", "Walking safari", "Bird watching", "Village / cultural visit", "Meals & dining", "Airport / bus transfers", "Custom itinerary"];

export const WILDLIFE = [
  ["Bengal tiger", "Bardiya is one of Nepal's best-known tiger habitats."],
  ["One-horned rhinoceros", "Seen in the park's grasslands and riverside areas."],
  ["Asian elephant", "Wild herds use the park and its corridors."],
  ["Swamp deer", "A grassland specialist found in the park."],
  ["Gharial and mugger", "Found along the Karnali river system."],
  ["Birdlife", "Hundreds of species recorded across forest and wetland."],
];

export const TESTIMONIALS = []; // Add only genuine, permitted guest reviews here.

export const NAV = [
  { to: "/accommodation", label: "Stay" },
  { to: "/experiences", label: "Experiences" },
  { to: "/dining", label: "Dining" },
  { to: "/destination/bardiya", label: "Discover Bardiya" },
  { to: "/travel-partners", label: "Travel Partners" },
  { to: "/about-us", label: "About" },
  { to: "/contact", label: "Contact" },
];
