# Meenakshi Dental Care

Website for Meenakshi Dental Care, Parvathi Nagar, Laggere, Bengaluru. Built by Infinity Web & Apps.

Next.js (static export), TypeScript, Tailwind CSS, GSAP, Framer Motion and Lucide, served by Cloudflare Workers static assets.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Local development |
| `npm run build` | Builds the static site into `out/` |
| `npx wrangler deploy` | Deploys `out/` to Cloudflare (after a build) |
| `npm run images -- <folder>` | Turns PNG renders into the WebP files in `public/img` |

## Where things live

- `src/config/clinic.ts`: name, phone, address, rating, reviews, doctor and hours
- `src/config/services.ts`: treatments and gallery
- `tools/render/`: Blender scripts for every 3D image (`pip install bpy scikit-image scipy`)

## Before launch

The clinic needs to confirm or supply:

- [ ] Address, phone number, WhatsApp on that number, and spelling of the Kannada name
- [ ] Treatments offered: set `confirmed: true` on each, delete the rest
- [ ] Weekly opening hours: `weeklyHours`
- [ ] Dr. Raghavendra's qualifications and registration number: `doctor`
- [ ] Portrait and clinic photographs: replace the files in `public/img`, set `photo: true`, and edit the captions in `About.tsx`
- [ ] The clinic's own HealthPlix link, if it has one: `healthplix`
- [ ] Permission to quote the three Google reviews

Then build with `NEXT_PUBLIC_CLINIC_APPROVED=true`. Until that is set, every page asks search engines not to list it. For a custom domain, also set `NEXT_PUBLIC_SITE_URL`.

The rating (4.3 from 34 reviews) is typed in by hand and does not update itself.

## Appointment requests

There is no backend. The form checks the details and opens WhatsApp with the message written. The visitor has to press send, and the page says that nothing is booked until the clinic replies.
