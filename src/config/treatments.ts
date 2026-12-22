import type { StaticImageData } from "next/image";
import { previewMode } from "./clinic";
import { images } from "./images";

export type Treatment = {
  id: string;
  name: string;
  summary: string;
  detail: string;
  image: { src: StaticImageData; alt: string };
  /** Set to true once the clinic confirms it offers this treatment. */
  confirmed: boolean;
};

const all: Treatment[] = [
  {
    id: "consultation",
    name: "General dental consultations",
    summary: "A calm conversation and a careful look at your teeth and gums.",
    detail: "Bring your questions. You leave knowing where things stand and which options are worth considering.",
    image: images.consultation,
    confirmed: false,
  },
  {
    id: "cleaning",
    name: "Teeth cleaning and preventive care",
    summary: "Removes the build-up that everyday brushing leaves behind.",
    detail: "Regular cleaning helps keep gums healthy and makes small concerns easier to notice early.",
    image: images.cleaning,
    confirmed: false,
  },
  {
    id: "fillings",
    name: "Dental fillings",
    summary: "Repairs a tooth affected by decay, so you can chew comfortably.",
    detail: "The affected area is cleaned and the tooth is rebuilt. Your dentist will explain which material suits it.",
    image: images.fillings,
    confirmed: false,
  },
  {
    id: "cosmetic",
    name: "Cosmetic dentistry",
    summary: "Considered refinements to the shape, shade or balance of your smile.",
    detail: "It begins with what you would like to change, and an honest discussion of what is suitable for you.",
    image: images.cosmetic,
    confirmed: false,
  },
  {
    id: "restorative",
    name: "Restorative dentistry",
    summary: "Rebuilds teeth that are worn, damaged or missing.",
    detail: "The aim is a bite that works well and feels like your own. Options depend on an examination.",
    image: images.restorative,
    confirmed: false,
  },
  {
    id: "root-canal",
    name: "Root canal treatment",
    summary: "Treats infection inside a tooth, with the aim of keeping the tooth.",
    detail: "Each step is explained before it starts, so you know what is happening and can ask for a pause.",
    image: images.rootCanal,
    confirmed: false,
  },
  {
    id: "whitening",
    name: "Teeth whitening",
    summary: "Lifts surface and deeper stains for a brighter shade.",
    detail: "Results vary from person to person. An examination first helps decide whether whitening is right for you.",
    image: images.whitening,
    confirmed: false,
  },
  {
    id: "smile-enhancement",
    name: "Smile enhancement",
    summary: "A plan that looks at your smile as a whole, not tooth by tooth.",
    detail: "Talk through what matters to you, then decide together which steps, if any, make sense.",
    image: images.smile,
    confirmed: false,
  },
];

/** Unconfirmed treatments are only ever visible in preview mode. */
export const treatments = all.filter((t) => t.confirmed || previewMode);
export const hasProvisional = treatments.some((t) => !t.confirmed);
