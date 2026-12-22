# Mello Dentistry

Marketing and appointment-enquiry website for Mello Dentistry, BTM Layout 2nd Stage, Bengaluru.
Built by Infinity Web & Apps with Next.js, TypeScript, Tailwind CSS, GSAP and Framer Motion. There is no database or paid service.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Where to change things

| What | File |
| --- | --- |
| Phone, address, hours, dentist profile, reviews, menu | `src/config/clinic.ts` |
| Treatments, and which ones are confirmed | `src/config/treatments.ts` |
| Photographs and their descriptions | `src/config/images.ts`, files in `src/assets/images` |
| Colours, type, buttons | `src/app/globals.css` |

## Before launch

1. In `treatments.ts`, set `confirmed: true` on every treatment the clinic offers.
2. In `clinic.ts`, fill in `dentist` and `openingHours`. Empty fields stay hidden.
3. Replace the gallery files with real clinic photographs, then set `clinicPhotosSupplied` to `true` in `images.ts`.
4. Copy the settings in `.env.example` to the host. Set `NEXT_PUBLIC_SITE_URL` to the live domain.
5. Set `NEXT_PUBLIC_PREVIEW_MODE=false`. **Until then the site shows provisional treatments and asks search engines not to index it.** Afterwards, only confirmed treatments appear, and the section is removed if there are none.
6. Optional: `NEXT_PUBLIC_GA_ID` for Google Analytics, `GOOGLE_SITE_VERIFICATION` for Search Console.

These settings are read at build time, so rebuild after changing them.

## Motion

GSAP ScrollTrigger drives everything tied to scrolling, through `data-` attributes documented in `src/components/motion/ScrollMotion.tsx`.
Framer Motion handles the menu, review carousel, form and magnetic button. The hero entrance is plain CSS.
With reduced motion switched on, content appears without animation.

## Photography

All current photographs are free stock from [Pexels](https://www.pexels.com/license/), colour graded to match. They do not show the clinic, its team or its patients. A wall sign was retouched out of the lounge series.
Pexels photo numbers, viewable at `pexels.com/photo/<number>`:

17640379, 17640381, 17640382, 17640383 (lounge); 3881161, 4202936, 4269368, 4269363, 5355702, 31017708, 3881449, 6812477, 3762453, 6529112, 6529217, 6812501, 7298633, 6812484, 6812479, 6812476, 36248805, 2082090.
