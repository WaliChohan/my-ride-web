"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, BriefcaseBusiness, CarFront, ShieldCheck } from "lucide-react";
import { buildWhatsAppBookingUrl } from "@/config/booking";
import { Magnetic } from "@/components/ui/Magnetic";
import { MaskedHeading } from "@/components/ui/KineticText";

const services = [
  {
    id: "self-drive", title: "Self-Drive Rentals", kicker: "THE OPEN ROAD, ON YOUR TERMS", icon: CarFront,
    description: "Choose a considered selection of late-model sedans and SUVs, delivered to your door and ready for the miles ahead.",
    points: ["Insured 2023–2026 models", "Straightforward documentation", "Doorstep delivery"], rate: 8500, city: "Lahore", category: "Self-Drive Rental",
    theme: "light",
  },
  {
    id: "chauffeur", title: "Chauffeur & Protocol", kicker: "ARRIVE WITH INTENTION", icon: BriefcaseBusiness,
    description: "Discreet, uniformed drivers for executive schedules, formal occasions, VIP protocol and journeys north.",
    points: ["Route-verified chauffeurs", "Executive & event protocol", "Intercity journeys"], rate: 12000, city: "Lahore", category: "Chauffeur & Protocol",
    theme: "dark",
  },
] as const;

const cardMotion = {
  hidden: { opacity: 0, y: 22 },
  visible: (index: number) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] as const } }),
};

export function ServicesSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="services" aria-labelledby="services-title" className="relative isolate overflow-hidden bg-[linear-gradient(135deg,#F4F6F9_0%,#E7ECF3_54%,#DCE3EE_100%)] px-5 py-16 text-[#0D0E12] sm:px-8 sm:py-20 lg:px-10 lg:py-24 xl:px-14">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_25%,rgba(255,255,255,.82),transparent_42%)]" />
      <div className="mx-auto max-w-[1540px]">
        <header className="grid gap-5 lg:grid-cols-[1.1fr_.9fr] lg:items-end">
          <div>
            <span className="inline-flex rounded-full bg-[#0D0E12] px-4 py-1.5 font-accent text-[9px] font-bold tracking-[0.17em] text-white">OUR MOBILITY SOLUTIONS</span>
            <MaskedHeading text="GO EVERYWHERE." className="mt-4 font-display text-[clamp(2.2rem,5.4vw,5rem)] font-extrabold uppercase leading-[.93] tracking-[-0.065em]" />
            <div className="mt-1 overflow-y-clip pb-1"><motion.h2 id="services-title" initial={reduceMotion ? false : { y: "105%" }} whileInView={{ y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }} className="font-display text-[clamp(2rem,5vw,4.65rem)] font-extrabold uppercase leading-[.93] tracking-[-0.065em] text-[#FF4D00]">MOVE ANYTHING.</motion.h2></div>
          </div>
          <p className="max-w-[510px] pb-1 font-sans text-sm leading-7 text-[#515967] sm:text-base lg:justify-self-end">One dependable Lahore mobility partner for personal journeys, corporate schedules and the things that need moving.</p>
        </header>

        <div className="mt-9 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {services.map((service, index) => {
            const Icon = service.icon;
            const dark = service.theme === "dark";
            const bookingUrl = buildWhatsAppBookingUrl({ carName: service.title, category: service.category, city: service.city, serviceMode: dark ? "With Chauffeur" : "Self-Drive", ratePerDay: service.rate });
            return (
              <motion.article id={service.id} key={service.id} custom={index} variants={cardMotion} initial={reduceMotion ? false : "hidden"} whileInView="visible" viewport={{ once: true, amount: 0.15 }} whileHover={reduceMotion ? undefined : { y: -6 }} transition={{ duration: 0.25 }} className={`scroll-mt-24 group relative isolate flex min-h-[350px] flex-col overflow-hidden rounded-[26px] border border-black/[0.065] p-6 shadow-[0_18px_48px_rgba(13,14,18,.055)] sm:min-h-[370px] sm:p-8 ${dark ? "bg-[#0D0E12] text-white" : "bg-white/90 text-[#0D0E12]"}`}>
                <div aria-hidden="true" className={`pointer-events-none absolute inset-0 -z-10 opacity-60 transition-opacity duration-500 group-hover:opacity-100 ${dark ? "bg-[linear-gradient(135deg,transparent_49.8%,rgba(255,255,255,.055)_50%,transparent_50.2%)] [background-size:56px_56px]" : "bg-[linear-gradient(135deg,transparent_49.7%,rgba(13,14,18,.045)_49.9%,transparent_50.2%),linear-gradient(45deg,transparent_49.7%,rgba(13,14,18,.035)_49.9%,transparent_50.2%)] [background-size:72px_72px]"}`} />
                <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-[#FF4D00] transition-transform duration-500 group-hover:scale-x-100" />
                <div className="flex items-start justify-between gap-4">
                  <span className={`flex h-12 w-12 items-center justify-center rounded-2xl ${dark ? "border border-[#FF4D00]/30 bg-[#FF4D00]/10 text-[#FF4D00]" : "bg-[#FF4D00]/[0.09] text-[#FF4D00]"}`}><Icon size={22} strokeWidth={1.7} className="transition-transform duration-300 group-hover:-rotate-6" /></span>
                  <span className={`font-mono text-[9px] tabular-nums tracking-[0.12em] ${dark ? "text-white/40" : "text-[#7A818C]"}`}>0{index + 1} / 02</span>
                </div>
                <div className="mt-7 max-w-[660px]">
                  <p className={`font-accent text-[8px] font-bold tracking-[0.2em] ${dark ? "text-[#FF4D00]" : "text-[#777E89]"}`}>{service.kicker}</p>
                  <h3 className="mt-2 font-display text-[clamp(1.55rem,3vw,2.45rem)] font-bold leading-[1.02] tracking-[-0.055em]">{service.title}</h3>
                  <p className={`mt-3 max-w-[560px] font-sans text-[13px] leading-6 ${dark ? "text-white/65" : "text-[#5D6470]"}`}>{service.description}</p>
                </div>
                <div className="mt-auto flex flex-col justify-between gap-5 border-t border-current/10 pt-5 sm:flex-row sm:items-end">
                  <ul className="grid gap-x-5 gap-y-2 sm:grid-cols-2">
                    {service.points.map((point) => <li key={point} className={`flex items-center gap-2 font-sans text-[10px] font-medium ${dark ? "text-white/75" : "text-[#424A56]"}`}><ShieldCheck size={13} className="shrink-0 text-[#FF4D00]" />{point}</li>)}
                  </ul>
                  <div className="flex shrink-0 items-end justify-between gap-4 sm:flex-col sm:items-end">
                    <p className={`whitespace-nowrap font-mono text-[10px] font-semibold tabular-nums ${dark ? "text-white" : "text-[#0D0E12]"}`}><span className="mr-1 font-sans text-[8px] font-medium text-current/50">FROM</span>PKR {service.rate.toLocaleString("en-PK")}<span className="ml-1 font-sans text-[9px] font-normal text-current/55">/ day</span></p>
                    <Magnetic strength={0.14}><a href={bookingUrl} target="_blank" rel="noopener noreferrer" data-cursor="reserve" data-cursor-text="BOOK" className={`inline-flex h-10 items-center gap-2 rounded-full px-4 font-accent text-[8px] font-bold tracking-[0.1em] transition-colors ${dark ? "bg-[#FF4D00] text-white hover:bg-[#E04300]" : "bg-[#0D0E12] text-white hover:bg-[#FF4D00]"}`}>BOOK ON WHATSAPP<ArrowUpRight size={13} /></a></Magnetic>
                  </div>
                </div>
                {service.id === "chauffeur" && <div aria-hidden="true" className="pointer-events-none absolute bottom-6 right-6 -z-0 hidden text-white/[0.055] sm:block"><BriefcaseBusiness size={102} strokeWidth={0.8} /></div>}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
