/**
 * Every fact about the clinic lives here. Leave a value null until the clinic
 * confirms it: the site then shows nothing, or a "please call" line, instead.
 */
const address = "#1/153, Ground Floor, Parvathinagar Bus Stop, Besides Malleshwara Medicals, Parvathi Nagar, Laggere, Bengaluru, Karnataka 560058";
const mapQuery = encodeURIComponent("Meenakshi Dental Care, Parvathi Nagar, Laggere, Bengaluru, Karnataka 560058");

export const clinic = {
  name: "Meenakshi Dental Care",
  nameKn: "ಮೀನಾಕ್ಷಿ ಡೆಂಟಲ್ ಸೆಂಟರ್",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://meenakshi-dental-care.infinitywebandapps.workers.dev",
  /** Search engines stay blocked until the clinic has approved the site. */
  approved: process.env.NEXT_PUBLIC_CLINIC_APPROVED === "true",

  phone: { display: "+91 99801 66051", href: "tel:+919980166051" },
  whatsapp: "https://wa.me/919980166051",
  healthplix: "https://book-appointment.healthplix.com/",

  address,
  addressLines: ["#1/153, Ground Floor, Parvathinagar Bus Stop", "Besides Malleshwara Medicals", "Parvathi Nagar, Laggere", "Bengaluru, Karnataka 560058"],
  directions: `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`,
  mapsPage: `https://www.google.com/maps/search/?api=1&query=${mapQuery}`,
  mapEmbed: `https://www.google.com/maps?q=${mapQuery}&z=16&output=embed`,

  /** Typed in by hand, not live. Update both together. */
  rating: { score: 4.3, count: 34 },

  doctor: {
    name: "Dr. Raghavendra",
    qualifications: null as string | null,
    registration: null as string | null,
  },

  /** e.g. [{ days: "Monday – Saturday", hours: "10 AM – 2 PM, 6:30 – 9 PM" }] */
  weeklyHours: null as { days: string; hours: string }[] | null,
  knownHours: { closes: "2:00 PM", reopens: "6:30 PM" },
};

export const reviews = [
  { text: "Doctor is nice person to get treatment… I recommend this doctor.", theme: "On being treated here" },
  { text: "Dr. Raghavendra is very experienced, affordable, and friendly with patients.", theme: "On Dr. Raghavendra" },
  { text: "Soft talking, cost-effective treatment, and brief explanations.", theme: "On manner and cost" },
];

export const nav = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Services", id: "services" },
  { label: "Reviews", id: "reviews" },
  { label: "Gallery", id: "gallery" },
  { label: "Contact", id: "contact" },
];
