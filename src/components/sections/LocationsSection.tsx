"use client";

import { motion, useReducedMotion } from "motion/react";
import { MapPin } from "lucide-react";

const hub = {
  address: "Mian Plaza, Main Blvd, Johar, Civic Centre Block D 2 Phase 1 Town, Lahore, 54782",
  // Approx. 11 m northeast of the mapped plaza point, placing the pin just off the exact spot.
  coordinates: "31.462854°N  74.288250°E",
};

export function LocationsSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="locations" aria-labelledby="locations-title" className="relative scroll-mt-20 overflow-hidden bg-[linear-gradient(135deg,#F4F6F9_0%,#E8EDF4_55%,#DCE3EE_100%)] px-5 py-16 text-[#0D0E12] sm:px-8 sm:py-20 lg:px-10 lg:py-24 xl:px-14">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(255,255,255,.88),transparent_58%)]" />
      <div className="relative mx-auto max-w-[1540px]">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div><span className="inline-flex rounded-full bg-[#0D0E12] px-4 py-1.5 font-accent text-[9px] font-bold tracking-[0.17em] text-white">OUR LOCATION</span><h2 id="locations-title" className="mt-4 font-display text-[clamp(2.15rem,4.8vw,4.3rem)] font-extrabold uppercase leading-[.94] tracking-[-0.065em]">LAHORE, <span className="text-[#FF4D00]">READY.</span></h2></div>
          <p className="max-w-[390px] pb-1 font-sans text-[13px] leading-6 text-[#5A626F]">Doorstep and airport delivery throughout Lahore, with dispatch available around the clock.</p>
        </header>

        <motion.article initial={reduceMotion ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.5 }} className="mt-8 grid overflow-hidden rounded-[26px] border border-black/[0.06] bg-white shadow-[0_18px_50px_rgba(13,14,18,.07)] lg:grid-cols-[1.15fr_.85fr]">
          <div className="relative min-h-[250px] overflow-hidden bg-[linear-gradient(135deg,#F8FAFC_0%,#E7ECF3_100%)] sm:min-h-[310px]">
            <div aria-hidden="true" className="absolute inset-0 opacity-70 [background-image:linear-gradient(0deg,transparent_48.8%,rgba(13,14,18,.07)_49.5%,rgba(13,14,18,.07)_50.5%,transparent_51.2%),linear-gradient(90deg,transparent_48.8%,rgba(13,14,18,.07)_49.5%,rgba(13,14,18,.07)_50.5%,transparent_51.2%),linear-gradient(35deg,transparent_48.9%,rgba(255,77,0,.11)_49.6%,rgba(255,77,0,.11)_50.3%,transparent_51.1%)] [background-size:56px_56px,56px_56px,220px_150px]" />
            <span className="absolute left-[22%] top-[56%] h-px w-[70%] rotate-[-12deg] bg-white/90 shadow-[0_0_0_5px_rgba(255,255,255,.28)]" />
            <span aria-hidden="true" className="absolute left-[53%] top-[47%] h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF4D00]/10" />
            <span aria-label="MyRide Lahore hub location" className="absolute left-[53%] top-[47%] flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#FF4D00] text-white shadow-[0_8px_24px_rgba(255,77,0,.34)]"><MapPin size={22} fill="#FF4D00" /></span>
            <span className="absolute left-5 top-5 rounded-full border border-white/80 bg-white/90 px-3 py-2 font-accent text-[8px] font-bold tracking-[0.13em] text-[#0D0E12]">MYRIDE.PK / LAHORE</span>
            <span className="absolute right-5 top-5 inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/90 px-3 py-2 font-mono text-[8px] font-semibold tracking-[0.1em] text-[#3F4652]"><i className="relative h-2 w-2 rounded-full bg-[#FF4D00] after:absolute after:-inset-1 after:animate-ping after:rounded-full after:bg-[#FF4D00]/25" />24/7 ACTIVE</span>
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-9 lg:p-12">
            <p className="font-accent text-[9px] font-bold tracking-[0.18em] text-[#FF4D00]">OUR OPERATING HUB</p>
            <h3 className="mt-3 font-display text-[clamp(1.8rem,3.6vw,3rem)] font-bold tracking-[-0.055em]">Lahore Main Hub</h3>
            <p className="mt-2 font-sans text-sm text-[#626B78]">Civic Centre · Johar Town</p>
            <p className="mt-4 max-w-lg font-sans text-xs leading-5 text-[#626B78]">{hub.address}</p>
            <p className="mt-5 font-mono text-[11px] font-medium tabular-nums tracking-[0.025em] text-[#555D69]">{hub.coordinates}</p>
            <a href="#locations" className="mt-7 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#0D0E12] font-accent text-[9px] font-bold tracking-[0.13em] text-white transition-colors hover:bg-[#FF4D00]">MYRIDE LAHORE HUB <MapPin size={15} /></a>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
