# My Ride.pk

My Ride.pk is a Lahore rent-a-car experience built with Next.js App Router, React, TypeScript, Tailwind CSS, Motion, GSAP, and Lenis. It presents self-drive and chauffeur rentals, airport transfers, and cargo and utility vehicles.

## Local setup

Requires Node.js and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Create an optimized production build with:

```bash
npm run build
```

## Project structure

- `src/app/` — App Router page, root layout, metadata, and global styles
- `src/components/layout/` — site navigation and footer
- `src/components/sections/` — hero, fleet, services, reviews, locations, and supporting sections
- `src/components/ui/` — interactive UI, including vehicle details and motion components
- `src/components/providers/` — smooth-scroll provider
- `src/data/` — fleet vehicle data and rates
- `src/config/` — booking/contact configuration
- `public/images/` — brand and vehicle imagery

## Key features

- Five-font typography system: Cormorant Garamond, Syne, Plus Jakarta Sans, JetBrains Mono, and Space Grotesk
- Orange, black, and white visual palette with the “Go Everywhere | Move Anything” kinetic hero
- Filterable fleet, PKR daily rates, vehicle detail dialog with photo gallery, driver options, and WhatsApp booking links
- Self-drive, chauffeur, airport transfer, and cargo/utility service sections
- Auto-advancing reviews with previous/next controls and one Lahore hub location pin
- Responsive layouts and reduced-motion-aware animation

## Configuration note

Set the official business WhatsApp number in `src/config/booking.ts` before using the booking links in production. The current value is a placeholder.
