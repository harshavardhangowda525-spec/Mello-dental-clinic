/** Provisional list. Set `confirmed: true` once the clinic confirms a treatment. */
export type Service = { id: string; name: string; img: string; alt: string; dark?: boolean; short: string; about: string; ask: string[]; confirmed: boolean };

export const services: Service[] = [
  { id: "consultation", name: "General Dental Consultation", img: "consult", alt: "3D illustration of a molar beside a gold-rimmed dental mirror", confirmed: false,
    short: "An examination, a conversation, and a clear idea of what comes next.",
    about: "A consultation is where most dental care begins. The dentist looks at your teeth and gums, listens to what has been bothering you, and talks through what they see.",
    ask: ["What did you notice, and how urgent is it?", "What are my options, including waiting?", "What will each option cost?"] },
  { id: "cleaning", name: "Dental Cleaning and Scaling", img: "clean", alt: "3D illustration of a molar surrounded by clear bubbles", confirmed: false,
    short: "Clears the hardened deposits that brushing leaves behind.",
    about: "Plaque that hardens into tartar cannot be brushed away at home. Scaling removes it from the surface of the teeth and along the gum line.",
    ask: ["How often should I have this done?", "Will my teeth feel sensitive afterwards?", "What should I change in my daily routine?"] },
  { id: "pain", name: "Dental Pain Consultation", img: "pain", alt: "3D illustration of a molar with glowing rings around its roots", dark: true, confirmed: false,
    short: "For a tooth that aches, throbs or reacts to hot and cold.",
    about: "Tooth pain has many possible causes, and the treatment depends on which one it is. This visit is about finding the source first. If you have facial swelling, fever, or trouble breathing or swallowing, go to a hospital straight away.",
    ask: ["What is causing the pain?", "Does this need treatment today?", "What can I do until then?"] },
  { id: "filling", name: "Tooth Filling", img: "fill", alt: "3D illustration of a gold inlay hovering above a prepared molar", confirmed: false,
    short: "Repairs a cavity and rebuilds the shape of the tooth.",
    about: "The decayed part of the tooth is removed and the space is filled, restoring the surface you chew on. Several filling materials exist, each with its own look, strength and cost.",
    ask: ["Which material do you suggest for this tooth?", "How long before I can eat normally?", "What if the cavity is deeper than expected?"] },
  { id: "root-canal", name: "Root Canal Treatment", img: "root", alt: "3D illustration of a glass molar with its canals glowing gold", dark: true, confirmed: false,
    short: "Treats the inside of a tooth so that the tooth itself can stay.",
    about: "When the soft tissue inside a tooth is infected or badly inflamed, it can be removed, and the canals cleaned and sealed. It is often considered as an alternative to taking the tooth out.",
    ask: ["Can this tooth be saved?", "How many visits will it take?", "Will I need a crown afterwards?"] },
  { id: "extraction", name: "Tooth Extraction", img: "extract", alt: "3D illustration of a molar lifted above a soft blue plinth", confirmed: false,
    short: "Removes a tooth when keeping it is no longer the better choice.",
    about: "Some teeth are too damaged, loose or badly placed to keep. The dentist will explain why removal is being suggested and how to look after the area while it heals.",
    ask: ["Is there any way to keep the tooth?", "What should I avoid afterwards?", "Should the gap be replaced?"] },
  { id: "crowns", name: "Crowns and Bridges", img: "crown", alt: "3D illustration of a porcelain crown above a prepared tooth", confirmed: false,
    short: "Covers a weakened tooth, or spans the gap left by a missing one.",
    about: "A crown fits over a tooth to protect it. A bridge uses the neighbouring teeth to hold a replacement in the gap. Both are made to measure, so they usually need more than one visit.",
    ask: ["Which material suits this position?", "What happens to the teeth on either side?", "How do I clean around it?"] },
  { id: "cosmetic", name: "Cosmetic Dentistry", img: "smile", alt: "3D illustration of an arch of front teeth", confirmed: false,
    short: "For the colour, shape or small gaps you would like to change.",
    about: "Cosmetic treatment is about how your teeth look, and it is always optional. It starts with what you would like to change and an honest talk about what is realistic.",
    ask: ["What result is realistic for me?", "How long does it last?", "Is there a simpler option?"] },
];

/** Studio illustrations stand in until the clinic supplies photographs. Set `photo: true` when one is swapped in. */
export const gallery = [
  { img: "g_exterior", title: "Clinic exterior", alt: "Illustration of an arched blue doorway and a window", photo: false },
  { img: "g_portrait", title: "Doctor portrait", alt: "Illustration of an empty gold picture frame", photo: false },
  { img: "g_reception", title: "Reception", alt: "Illustration of a fluted white reception desk under three pendant lamps", photo: false },
  { img: "g_consult", title: "Consultation area", alt: "Illustration of two chairs at a round table with a tooth model on it", photo: false },
  { img: "g_treat", title: "Treatment room", alt: "Illustration of a blue dental chair with a lamp", photo: false },
  { img: "g_equip", title: "Dental equipment", alt: "Illustration of dental instruments on a navy tray", photo: false },
];
