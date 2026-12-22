/**
 * Every photograph on the site. To swap in the clinic's own pictures, replace the file in
 * src/assets/images (same name), update `alt`, and set `clinicPhotosSupplied` to true once
 * the gallery shows the real clinic.
 */
import hero from "@/assets/images/hero.jpg";
import aboutMain from "@/assets/images/about-main.jpg";
import aboutDetail from "@/assets/images/about-detail.jpg";
import story1 from "@/assets/images/story-1.jpg";
import story2 from "@/assets/images/story-2.jpg";
import story3 from "@/assets/images/story-3.jpg";
import story4 from "@/assets/images/story-4.jpg";
import consultation from "@/assets/images/treatment-consultation.jpg";
import cleaning from "@/assets/images/treatment-cleaning.jpg";
import fillings from "@/assets/images/treatment-fillings.jpg";
import cosmetic from "@/assets/images/treatment-cosmetic.jpg";
import restorative from "@/assets/images/treatment-restorative.jpg";
import rootCanal from "@/assets/images/treatment-root-canal.jpg";
import whitening from "@/assets/images/treatment-whitening.jpg";
import smile from "@/assets/images/treatment-smile.jpg";
import dentistDetail from "@/assets/images/dentist-detail.jpg";
import g1 from "@/assets/images/gallery-1.jpg";
import g2 from "@/assets/images/gallery-2.jpg";
import g3 from "@/assets/images/gallery-3.jpg";
import g4 from "@/assets/images/gallery-4.jpg";
import g5 from "@/assets/images/gallery-5.jpg";
import g6 from "@/assets/images/gallery-6.jpg";
import appointment from "@/assets/images/appointment.jpg";

/** While false, the site states that its interiors are illustrative. */
export const clinicPhotosSupplied = false;

export const images = {
  hero: { src: hero, alt: "Softly lit lounge with curved ivory seating, plants and a terrazzo reception desk" },
  aboutMain: { src: aboutMain, alt: "Woman smiling, at ease in a dental chair" },
  aboutDetail: { src: aboutDetail, alt: "Bamboo toothbrushes, a candle and a white vase on a marble shelf" },
  story: [
    { src: story1, alt: "Quiet lounge with a rounded sofa, a glowing table lamp and fresh greenery" },
    { src: story2, alt: "Patient in a dental chair listening to her dentist" },
    { src: story3, alt: "Dentist using a model of teeth to explain a treatment" },
    { src: story4, alt: "Relaxed patient smiling in a dental chair beside a clinician" },
  ],
  consultation: { src: consultation, alt: "Clinician pointing to a scan of teeth on a screen during a consultation" },
  cleaning: { src: cleaning, alt: "Patient resting with eyes closed during a gentle dental check" },
  fillings: { src: fillings, alt: "Row of polished dental handpieces" },
  cosmetic: { src: cosmetic, alt: "Close view of a bright, natural smile" },
  restorative: { src: restorative, alt: "Clinician holding a clear model of teeth" },
  rootCanal: { src: rootCanal, alt: "Clinician explaining a dental X-ray to a patient" },
  whitening: { src: whitening, alt: "Row of tooth shade samples from light to dark" },
  smile: { src: smile, alt: "Close view of a person smiling broadly" },
  dentistDetail: { src: dentistDetail, alt: "Neatly arranged dental handpieces in a bright treatment room" },
  appointment: { src: appointment, alt: "" },
};

export const gallery = [
  { src: g1, alt: "Lounge seen from above, with curved seating around a low wooden table", caption: "Clinic interiors" },
  { src: g2, alt: "Rounded terrazzo reception desk in front of tall screened windows", caption: "Reception area" },
  { src: g3, alt: "Treatment room with a dark dental chair and white cabinetry", caption: "Treatment rooms" },
  { src: g4, alt: "Dental handpieces hanging in a neat row", caption: "Dental equipment" },
  { src: g5, alt: "Curved plaster walls lit softly from above", caption: "Architectural details" },
  { src: g6, alt: "Armchair and footstool beside a bright window", caption: "Patient-friendly spaces" },
];
