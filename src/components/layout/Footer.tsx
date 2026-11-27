"use client";

import { ArrowUp, ArrowUpRight, MessageCircle, Phone } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Magnetic } from "@/components/ui/Magnetic";
import { buildWhatsAppMessageUrl, getMyRidePhoneHref, getMyRidePhoneNumber } from "@/config/booking";

const contactPhone = getMyRidePhoneNumber();
const phoneHref = getMyRidePhoneHref();
const whatsappHref = buildWhatsAppMessageUrl("Hello MyRide.pk, I’d like to book a ride.");

const quickLinks = [["Home", "#top"], ["Our Fleet", "#fleet"], ["Services", "#services"], ["About Us", "#about"], ["Locations", "#locations"], ["Reviews", "#reviews"]] as const;
const fleetLinks = [["Executive Sedans", "#fleet"], ["Comfort Sedans", "#fleet"], ["Premium 4x4 SUVs", "#fleet"], ["Self-Drive Rentals", "#self-drive"], ["Chauffeur & Protocol", "#chauffeur"]] as const;

export function Footer() {
  return (
    <footer id="contact" className="scroll-mt-20 bg-[#0D0E12] px-5 pb-6 pt-12 text-white sm:px-8 sm:pb-8 sm:pt-16 lg:px-10 lg:pt-20 xl:px-14">
      <div className="mx-auto max-w-[1540px]">
        <div className="relative overflow-hidden rounded-[26px] border border-white/[0.08] bg-[#17181E] px-5 py-7 sm:px-8 sm:py-9 lg:flex lg:items-end lg:justify-between lg:gap-8 lg:px-10">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-35 [background-image:linear-gradient(135deg,transparent_49.8%,rgba(255,255,255,.09)_50%,transparent_50.2%)] [background-size:70px_70px]" />
          <div className="relative"><p className="font-accent text-[8px] font-bold tracking-[0.2em] text-[#FF4D00]">YOUR NEXT JOURNEY STARTS HERE</p><h2 className="mt-3 max-w-3xl font-display text-[clamp(2rem,5vw,4.4rem)] font-extrabold uppercase leading-[.93] tracking-[-0.065em]">READY TO HIT THE ROAD?<br /><span className="text-[#FF4D00]">BOOK IN 60 SECONDS.</span></h2><p className="mt-3 max-w-xl font-sans text-[11px] leading-6 text-white/55 sm:text-xs">Tell us where you’re going. Our dispatch team will help confirm the right ride, rate and pickup details.</p></div>
          <div className="relative mt-6 flex flex-wrap gap-2.5 lg:mb-1 lg:mt-0 lg:shrink-0">
            <Magnetic strength={0.14}><a href={whatsappHref} target="_blank" rel="noopener noreferrer" data-cursor="reserve" data-cursor-text="BOOK" className="inline-flex h-12 items-center gap-2 rounded-full bg-[#FF4D00] px-5 font-accent text-[8px] font-bold tracking-[0.1em] text-white shadow-[0_10px_26px_rgba(255,77,0,.2)] transition-colors hover:bg-[#E04300]"><MessageCircle size={15} />BOOK ON WHATSAPP<ArrowUpRight size={14} /></a></Magnetic>
            <Magnetic strength={0.12}><a href={phoneHref} data-cursor="reserve" data-cursor-text="CALL" className="inline-flex h-12 items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-5 font-accent text-[8px] font-bold tracking-[0.1em] text-white transition-colors hover:border-[#FF4D00] hover:text-[#FF4D00]"><Phone size={14} />CALL DISPATCH</a></Magnetic>
          </div>
        </div>

        <div className="grid gap-9 border-b border-white/10 py-10 sm:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr_1.15fr] lg:gap-8 lg:py-12">
          <div><a href="#top" aria-label="MyRide.pk home"><BrandLogo size="md" variant="dark" showTagline /></a><p className="mt-4 max-w-[270px] font-sans text-[10px] leading-6 text-white/45">Considered car rental, professional chauffeurs and practical mobility for every kind of journey.</p></div>
          <nav aria-label="Footer navigation"><h3 className="font-accent text-[8px] font-bold tracking-[0.18em] text-white/40">EXPLORE MYRIDE</h3><ul className="mt-4 space-y-3">{quickLinks.map(([label, href]) => <li key={label}><a href={href} className="font-sans text-[11px] text-white/75 transition-colors hover:text-[#FF4D00]">{label}</a></li>)}</ul></nav>
          <nav aria-label="Fleet categories"><h3 className="font-accent text-[8px] font-bold tracking-[0.18em] text-white/40">FLEET & SERVICES</h3><ul className="mt-4 space-y-3">{fleetLinks.map(([label, href]) => <li key={label}><a href={href} className="font-sans text-[11px] text-white/75 transition-colors hover:text-[#FF4D00]">{label}</a></li>)}</ul></nav>
          <div><h3 className="font-accent text-[8px] font-bold tracking-[0.18em] text-white/40">24/7 CONTACT & HUBS</h3><div className="mt-4 space-y-3"><a href={phoneHref} className="block font-mono text-[11px] tabular-nums text-white/80 transition-colors hover:text-[#FF4D00]">{contactPhone}</a><a href={whatsappHref} target="_blank" rel="noopener noreferrer" data-cursor="reserve" className="inline-flex items-center gap-1.5 font-sans text-[10px] text-white/75 transition-colors hover:text-[#FF4D00]"><MessageCircle size={12} className="text-[#FF4D00]" />WhatsApp dispatch</a><a href="mailto:bookings@myride.pk" className="block font-sans text-[11px] text-white/75 transition-colors hover:text-[#FF4D00]">bookings@myride.pk</a><p className="font-sans text-[10px] text-white/45">Lahore <span className="px-1 text-[#FF4D00]">•</span> Pakistan</p></div></div>
        </div>

        <div className="flex flex-col gap-4 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[8px] tabular-nums tracking-[0.06em] text-white/40">© 2026 MyRide.pk. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-sans text-[9px] text-white/45"><a href="mailto:bookings@myride.pk?subject=Terms%20%26%20Rental%20Policy" className="transition-colors hover:text-white">Terms &amp; Rental Policy</a><a href="mailto:bookings@myride.pk?subject=Privacy%20Policy" className="transition-colors hover:text-white">Privacy Policy</a></div>
          <Magnetic strength={0.1}><a href="#top" className="inline-flex items-center gap-2 font-accent text-[8px] font-bold tracking-[0.12em] text-white/70 transition-colors hover:text-[#FF4D00]">BACK TO TOP<ArrowUp size={13} className="text-[#FF4D00]" /></a></Magnetic>
        </div>
      </div>
    </footer>
  );
}
