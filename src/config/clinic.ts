/**
 * Single source of truth for everything the clinic may want to change.
 * Anything set to `null` is unverified and is simply not shown on the site.
 */

export const previewMode = process.env.NEXT_PUBLIC_PREVIEW_MODE !== "false";

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");

type OpeningHours = { days: string; opens: string; closes: string };

export const clinic = {
  name: "Mello Dentistry",
  statement: "Dentistry, reimagined for your comfort.",
  supporting:
    "Experience personalized dental care in a thoughtfully designed environment where your comfort comes first.",
  phone: { display: "+91 81475 84403", e164: "+918147584403", whatsapp: "918147584403" },
  address: {
    street: "450, 1st Floor, 6th Main, 7th Cross Road, Mico Layout, BTM Layout 2nd Stage",
    lines: ["450, 1st Floor, 6th Main, 7th Cross Road", "Mico Layout, BTM Layout 2nd Stage", "Bengaluru, Karnataka 560076"],
    locality: "Bengaluru",
    region: "Karnataka",
    postalCode: "560076",
    country: "IN",
    plusCode: "WJ74+93 Bengaluru, Karnataka",
  },
  /** As supplied by the clinic. These are static and do not update from Google. */
  google: { rating: "5.0", reviewCount: 21 },
  /** Closing time as reported. The weekly schedule has not been verified. */
  reportedClosing: "9 PM" as string | null,
  /** e.g. [{ days: "Monday to Saturday", opens: "10 AM", closes: "9 PM" }] */
  openingHours: null as OpeningHours[] | null,
} as const;

const fullAddress = `${clinic.address.street}, Bengaluru, Karnataka 560076`;
const mapsQuery = encodeURIComponent(`${clinic.name}, ${fullAddress}`);

export const links = {
  call: `tel:${clinic.phone.e164}`,
  whatsapp: whatsappLink(`Hello ${clinic.name}, I have a question about visiting the clinic.`),
  directions: `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`,
  map: `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`,
  mapEmbed: `https://www.google.com/maps?q=${mapsQuery}&z=16&output=embed`,
};

export function whatsappLink(message: string) {
  return `https://wa.me/${clinic.phone.whatsapp}?text=${encodeURIComponent(message)}`;
}

/**
 * Dentist profile. Every field is optional; the section shows only what is filled in.
 * `photo` takes a static import, e.g. `import portrait from "@/assets/images/dentist.jpg"`.
 */
export const dentist = {
  name: null as string | null,
  photo: null as import("next/image").StaticImageData | null,
  qualifications: null as string | null,
  specializations: [] as string[],
  biography: null as string | null,
  philosophy: null as string | null,
};

export const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Treatments", href: "#treatments" },
  { label: "Our Experience", href: "#experience" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export const pillars = [
  {
    title: "A calming environment",
    text: "Soft light, quiet corners and natural textures. The room starts to settle you before anyone reaches for an instrument.",
  },
  {
    title: "Personalized attention",
    text: "Your visit is shaped around you: your concerns, your pace, and the questions you have been meaning to ask.",
  },
  {
    title: "Clear treatment explanations",
    text: "You hear what was found, what it means and what your options are, in plain words, before anything begins.",
  },
  {
    title: "Comfort-focused dental care",
    text: "Tell us when you need a pause. Treatment moves at a pace that lets you stay at ease from start to finish.",
  },
];

/** Genuine excerpts supplied by the clinic. Do not add reviews that patients did not write. */
export const reviews = [
  {
    name: "Raj Harsora",
    quote: "The clinic has such a beautiful, spa-like ambience that you almost forget you’re at a dental clinic.",
  },
  {
    name: "Pradnya Mahajan",
    quote: "A perfect blend of professional care, personal attention, and a soothing experience.",
  },
  {
    name: "Oscar Kori",
    quote: "She was exceptionally professional, friendly, and approachable throughout the treatment.",
  },
];
