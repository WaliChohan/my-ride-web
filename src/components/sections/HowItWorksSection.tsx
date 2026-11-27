"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowRight, BadgeCheck, CalendarDays, Check, MessageCircle, PackageCheck, Search } from "lucide-react";

const steps = [
  { number: "01", title: "Choose your ride or service", body: "Browse executive sedans, 4×4 SUVs, chauffeur journeys and cargo vehicles in the MyRide fleet.", icon: Search, note: "FIND THE RIGHT FIT" },
  { number: "02", title: "Confirm on WhatsApp", body: "Send your city, timing and preferred service directly to our dispatch team. We’ll confirm availability with you.", icon: MessageCircle, note: "DIRECT, HUMAN SUPPORT" },
  { number: "03", title: "Receive it. Then go.", body: "Your inspected, prepared vehicle arrives at your home, office or airport terminal at the agreed time.", icon: PackageCheck, note: "DELIVERED TO YOUR DOOR" },
];

export function HowItWorksSection() {
  const [requirements, setRequirements] = useState<"self" | "chauffeur">("self");
  const reduceMotion = useReducedMotion();

  return (
    <section aria-labelledby="process-title" className="relative overflow-hidden bg-[#0D0E12] px-5 py-16 text-white sm:px-8 sm:py-20 lg:px-10 lg:py-24 xl:px-14">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.22] [background-image:linear-gradient(135deg,transparent_49.8%,rgba(255,255,255,.07)_50%,transparent_50.2%)] [background-size:96px_96px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 top-0 h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle,rgba(255,77,0,.12),transparent_68%)] blur-3xl" />
      <div className="relative mx-auto max-w-[1540px]">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-flex rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 font-accent text-[9px] font-bold tracking-[0.17em] text-white/85">SIMPLE 3-STEP DISPATCH</span>
            <h2 id="process-title" className="mt-4 max-w-4xl font-display text-[clamp(2rem,5vw,4.5rem)] font-extrabold uppercase leading-[.94] tracking-[-0.065em]">BOOKED IN UNDER <span className="text-[#FF4D00]">2 MINUTES.</span></h2>
          </div>
          <p className="max-w-[330px] pb-1 font-sans text-sm leading-6 text-white/55">A clear conversation, a confirmed vehicle, and a handover that runs to your schedule.</p>
        </header>

        <div className="relative mt-12 grid gap-7 lg:grid-cols-3 lg:gap-8">
          <motion.div aria-hidden="true" initial={reduceMotion ? false : { scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }} className="absolute left-[15%] right-[15%] top-7 hidden h-px origin-left bg-gradient-to-r from-[#FF4D00] via-[#FF4D00]/65 to-white/15 lg:block" />
          {steps.map(({ number, title, body, icon: Icon, note }, index) => (
            <motion.article key={number} initial={reduceMotion ? false : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.55, delay: index * 0.1 }} className="relative">
              <div className="relative z-[1] flex items-center justify-between lg:justify-start"><span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#FF4D00]/45 bg-[#15161B] font-mono text-sm font-medium tabular-nums text-[#FF4D00] shadow-[0_0_0_8px_#0D0E12]">{number}</span><Icon size={19} strokeWidth={1.5} className="text-white/40 lg:hidden" /><span className="hidden h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#15161B] text-[#FF4D00] lg:ml-auto lg:flex"><Icon size={17} strokeWidth={1.5} /></span></div>
              <p className="mt-6 font-accent text-[8px] font-bold tracking-[0.2em] text-[#FF4D00]">{note}</p>
              <h3 className="mt-2 max-w-[320px] font-display text-[23px] font-bold leading-[1.08] tracking-[-0.04em]">{title}</h3>
              <p className="mt-3 max-w-[390px] font-sans text-[12px] leading-6 text-white/55">{body}</p>
              {index < steps.length - 1 && <ArrowRight aria-hidden="true" size={15} className="absolute -bottom-5 right-0 hidden text-white/20 lg:block" />}
            </motion.article>
          ))}
        </div>

        <div className="mt-12 grid overflow-hidden rounded-[22px] border border-white/10 bg-white/[0.045] lg:grid-cols-[.8fr_1.2fr]">
          <div className="border-b border-white/10 p-5 sm:p-6 lg:border-b-0 lg:border-r">
            <p className="font-accent text-[8px] font-bold tracking-[0.18em] text-white/45">A FEW THINGS TO HAVE READY</p>
            <div role="tablist" aria-label="Rental requirements" className="mt-4 flex rounded-full border border-white/10 bg-black/20 p-1">
              <button id="requirement-self" role="tab" aria-selected={requirements === "self"} aria-controls="requirements-panel" onClick={() => setRequirements("self")} className={`flex-1 rounded-full px-3 py-2.5 font-accent text-[8px] font-bold tracking-[0.08em] transition-colors ${requirements === "self" ? "bg-white text-[#0D0E12]" : "text-white/55 hover:text-white"}`}>SELF-DRIVE</button>
              <button id="requirement-chauffeur" role="tab" aria-selected={requirements === "chauffeur"} aria-controls="requirements-panel" onClick={() => setRequirements("chauffeur")} className={`flex-1 rounded-full px-3 py-2.5 font-accent text-[8px] font-bold tracking-[0.08em] transition-colors ${requirements === "chauffeur" ? "bg-white text-[#0D0E12]" : "text-white/55 hover:text-white"}`}>WITH CHAUFFEUR</button>
            </div>
          </div>
          <motion.div key={requirements} id="requirements-panel" role="tabpanel" aria-labelledby={requirements === "self" ? "requirement-self" : "requirement-chauffeur"} initial={reduceMotion ? false : { opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.25 }} className="flex flex-col justify-center gap-3 p-5 sm:p-6 md:flex-row md:items-center md:gap-7">
            {(requirements === "self" ? ["Valid CNIC", "Valid driving licence"] : ["CNIC for booking", "No self-drive deposit hassle"]).map((item) => <span key={item} className="inline-flex items-center gap-2 font-sans text-[11px] font-medium text-white/80"><span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#FF4D00]/15 text-[#FF4D00]"><Check size={13} /></span>{item}</span>)}
            <span className="md:ml-auto inline-flex items-center gap-1.5 font-mono text-[8px] tracking-[0.1em] text-white/35"><BadgeCheck size={12} className="text-[#FF4D00]" />CLEAR BEFORE YOU BOOK</span>
          </motion.div>
        </div>
        <div className="mt-5 flex items-center justify-center gap-2 font-mono text-[8px] tabular-nums tracking-[0.12em] text-white/35"><CalendarDays size={12} className="text-[#FF4D00]" />NEED A SPECIFIC PICKUP TIME?<span className="hidden sm:inline">JUST TELL DISPATCH.</span><ArrowDown size={12} className="text-[#FF4D00]" /></div>
      </div>
    </section>
  );
}
