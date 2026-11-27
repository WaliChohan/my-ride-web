"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, BadgeCheck, Clock3, Gauge, Headphones, ShieldCheck } from "lucide-react";
import { Magnetic } from "@/components/ui/Magnetic";
import { MaskedHeading } from "@/components/ui/KineticText";
import { buildWhatsAppMessageUrl } from "@/config/booking";

const standards = [
  { value: "99.4%", title: "On-Time Dispatch", detail: "Prompt doorstep and airport handovers throughout Lahore.", icon: Clock3 },
  { value: "READY", title: "Spotless & Ready", detail: "Every car is cleaned, checked, and fueled before it reaches you—so your drive starts smoothly.", icon: Gauge },
  { value: "Zero", title: "Hidden Surprises", detail: "Clear daily rates, upfront deposit rules and fleet insurance details.", icon: ShieldCheck },
  { value: "24/7", title: "Live Support", detail: "A dedicated WhatsApp and phone concierge from pickup to return.", icon: Headphones },
];

export function AboutSection() {
  const reduceMotion = useReducedMotion();
  const dispatchUrl = buildWhatsAppMessageUrl("Hello MyRide.pk, I’d like to speak with the dispatch team about a rental.");

  return (
    <section id="about" aria-labelledby="about-title" className="relative isolate scroll-mt-20 overflow-hidden bg-[linear-gradient(135deg,#F4F6F9_0%,#E8EDF4_55%,#DCE3EE_100%)] px-5 py-16 text-[#0D0E12] sm:px-8 sm:py-20 lg:px-10 lg:py-24 xl:px-14">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_5%_5%,rgba(255,255,255,.92),transparent_44%)]" />
      <div className="mx-auto grid max-w-[1540px] gap-10 lg:grid-cols-[.9fr_1.1fr] lg:items-center lg:gap-14">
        <div>
          <span className="inline-flex rounded-full bg-[#0D0E12] px-4 py-1.5 font-accent text-[9px] font-bold tracking-[0.17em] text-white">ABOUT MYRIDE.PK</span>
          <MaskedHeading text="BUILT FOR PAKISTAN'S ROADS." className="mt-4 max-w-[620px] font-display text-[clamp(2rem,4.5vw,4.1rem)] font-extrabold uppercase leading-[.96] tracking-[-0.065em]" />
          <div className="mt-1 overflow-y-clip pb-1"><motion.h2 id="about-title" initial={reduceMotion ? false : { y: "105%" }} whileInView={{ y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }} className="font-display text-[clamp(1.9rem,4.1vw,3.8rem)] font-extrabold uppercase leading-[.96] tracking-[-0.065em] text-[#FF4D00]">DRIVEN BY TRUST.</motion.h2></div>
          <p className="mt-5 max-w-[620px] font-sans text-[13px] leading-7 text-[#4B5160] sm:text-sm">MyRide.pk brings a considered rental experience to Lahore: showroom-condition 2023–2026 vehicles, transparent PKR pricing, professional chauffeurs and dispatch support around the clock. We make the details clear before the journey begins, so you can focus on where you’re going.</p>

          <div className="mt-7 flex flex-col gap-4 border-l-2 border-[#FF4D00] bg-white/60 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-5">
            <div><p className="font-display text-sm font-bold tracking-[-0.02em]">A real person, accountable for every handover.</p><p className="mt-1 font-sans text-[10px] leading-5 text-[#68707D]">The MyRide operations team is here before, during and after your booking.</p></div>
            <BadgeCheck size={20} className="hidden shrink-0 text-[#FF4D00] sm:block" />
          </div>
          <Magnetic strength={0.16}><a href={dispatchUrl} target="_blank" rel="noopener noreferrer" data-cursor="reserve" data-cursor-text="CHAT" className="mt-5 inline-flex h-12 items-center gap-2.5 rounded-full bg-[#FF4D00] px-5 font-accent text-[9px] font-bold tracking-[0.12em] text-white shadow-[0_12px_26px_rgba(255,77,0,.2)] transition-colors hover:bg-[#E04300]">CHAT WITH DISPATCH<ArrowUpRight size={15} /></a></Magnetic>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
          {standards.map(({ value, title, detail, icon: Icon }, index) => <motion.article key={title} initial={reduceMotion ? false : { opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.48, delay: index * 0.07 }} className="group rounded-2xl border border-black/[0.06] bg-white/95 p-5 shadow-[0_14px_36px_rgba(13,14,18,0.05)] sm:p-6">
            <div className="flex items-center justify-between"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FF4D00]/[0.08] text-[#FF4D00]"><Icon size={19} strokeWidth={1.7} /></span><span className="font-mono text-[8px] tabular-nums tracking-[0.12em] text-[#8C929C]">0{index + 1} / 04</span></div>
            <p className="mt-6 font-mono text-[clamp(1.25rem,2.2vw,1.8rem)] font-semibold tabular-nums tracking-[-0.055em] text-[#0D0E12]">{value}</p>
            <h3 className="mt-1 font-display text-[16px] font-bold tracking-[-0.035em]">{title}</h3>
            <p className="mt-2 font-sans text-[10px] leading-[1.7] text-[#69717E]">{detail}</p>
          </motion.article>)}
        </div>
      </div>
    </section>
  );
}
