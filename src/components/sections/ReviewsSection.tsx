"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, BriefcaseBusiness, CarFront, Quote, ShieldCheck, Star } from "lucide-react";

type ReviewCategory = "Self-Drive" | "Chauffeur" | "Corporate & Cargo";
type Review = { category: ReviewCategory; trip: string; city: string; reviewer: string; role: string; quote: string };

const reviews: Review[] = [
  { category: "Corporate & Cargo", trip: "Corporate travel · Executive sedan", city: "Gulberg, Lahore", reviewer: "A. Rahman", role: "Corporate traveller", quote: "The car arrived clean and exactly when our meeting schedule needed it. Booking over WhatsApp made the whole handoff easy." },
  { category: "Self-Drive", trip: "Self-drive · SUV", city: "DHA, Lahore", reviewer: "S. Ahmed", role: "Family trip", quote: "We had room for the family and luggage, and the team explained the vehicle clearly before we set off for the weekend." },
  { category: "Chauffeur", trip: "Airport pickup · Chauffeur", city: "Allama Iqbal International", reviewer: "M. Siddiqui", role: "Inbound traveller", quote: "Our driver was waiting when we came through arrivals. A calm, comfortable start after a long flight." },
  { category: "Chauffeur", trip: "Wedding protocol · Chauffeur", city: "Gulberg, Lahore", reviewer: "N. Ali", role: "Wedding guest", quote: "The driver was courteous and the timing stayed on track across several stops. It took one thing off a very busy day." },
  { category: "Corporate & Cargo", trip: "Utility · Business use", city: "Lahore", reviewer: "F. Khan", role: "Business customer", quote: "Dispatch helped us find a practical vehicle on a tight schedule, without a long back-and-forth." },
];

const filters: Array<"All Reviews" | ReviewCategory> = ["All Reviews", "Self-Drive", "Chauffeur", "Corporate & Cargo"];
const metrics = [
  { value: "4.9", suffix: "/ 5.0", label: "AVERAGE CLIENT RATING", icon: Star },
  { value: "12,000+", suffix: "", label: "COMPLETED TRIPS", icon: CarFront },
  { value: "24/7", suffix: "", label: "LIVE DISPATCH", icon: BriefcaseBusiness },
  { value: "100%", suffix: "FOCUS", label: "LAHORE SERVICE", icon: ShieldCheck },
];

export function ReviewsSection() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All Reviews");
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();
  const filtered = useMemo(() => filter === "All Reviews" ? reviews : reviews.filter((review) => review.category === filter), [filter]);
  const review = filtered[activeIndex % filtered.length];
  const changeFilter = (next: (typeof filters)[number]) => { setFilter(next); setActiveIndex(0); };
  const changeReview = (direction: number) => setActiveIndex((index) => (index + direction + filtered.length) % filtered.length);

  useEffect(() => {
    if (paused || filtered.length < 2 || reduceMotion) return;
    const timer = window.setInterval(() => setActiveIndex((index) => (index + 1) % filtered.length), 5000);
    return () => window.clearInterval(timer);
  }, [filter, filtered.length, paused, reduceMotion]);

  return (
    <section id="reviews" aria-labelledby="reviews-title" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocusCapture={() => setPaused(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false); }} className="relative overflow-hidden bg-[linear-gradient(135deg,#F4F6F9_0%,#E7ECF3_58%,#DCE3EE_100%)] px-5 py-16 text-[#0D0E12] sm:px-8 sm:py-20 lg:px-10 lg:py-24 xl:px-14">
      <div aria-hidden="true" className="pointer-events-none absolute -left-36 top-12 h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,.9),transparent_68%)] blur-2xl" />
      <div className="relative mx-auto max-w-[1540px]">
        <div className="grid gap-7 lg:grid-cols-[.85fr_1.15fr] lg:items-end">
          <header>
            <span className="inline-flex rounded-full bg-[#0D0E12] px-4 py-1.5 font-accent text-[9px] font-bold tracking-[0.17em] text-white">THE MYRIDE STANDARD</span>
            <h2 id="reviews-title" className="mt-4 font-display text-[clamp(2.1rem,5vw,4.6rem)] font-extrabold uppercase leading-[.94] tracking-[-0.065em]">MILES OF <span className="text-[#FF4D00]">CONFIDENCE.</span></h2>
            <p className="mt-3 max-w-[440px] font-sans text-sm leading-6 text-[#545C69]">Every journey is a promise kept: thoughtful service, clear communication and a vehicle ready for the road.</p>
          </header>
          <div className="grid grid-cols-2 overflow-hidden rounded-[20px] border border-black/[0.06] bg-white/80 shadow-[0_14px_38px_rgba(13,14,18,.045)] backdrop-blur-xl sm:grid-cols-4">
            {metrics.map(({ value, suffix, label, icon: Icon }, index) => <div key={label} className={`min-w-0 px-3 py-4 sm:px-4 sm:py-5 ${index > 1 ? "border-t border-black/[0.06] sm:border-t-0" : ""} ${index % 2 ? "border-l border-black/[0.06]" : ""} ${index === 2 ? "sm:border-l" : ""}`}><div className="flex items-center justify-between gap-1"><Icon size={14} className="text-[#FF4D00]" /><span className="font-mono text-[8px] tracking-[0.1em] text-[#8A909B]">0{index + 1}</span></div><p className="mt-3 whitespace-nowrap font-mono text-[clamp(1.05rem,2vw,1.55rem)] font-semibold tabular-nums tracking-[-0.06em] text-[#0D0E12]">{value}<span className="ml-1 text-[9px] font-medium tracking-normal text-[#737A86]">{suffix}</span></p><p className="mt-1 font-accent text-[7px] font-bold tracking-[0.1em] text-[#747C89] sm:text-[8px]">{label}</p></div>)}
          </div>
        </div>

        <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div role="group" aria-label="Filter customer reviews" className="flex max-w-full gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">{filters.map((item) => <button key={item} type="button" aria-pressed={filter === item} onClick={() => changeFilter(item)} className={`shrink-0 rounded-full border px-3.5 py-2.5 font-accent text-[8px] font-bold tracking-[0.07em] transition-colors sm:px-4 ${filter === item ? "border-[#0D0E12] bg-[#0D0E12] text-white" : "border-black/[0.08] bg-white/75 text-[#59616D] hover:border-[#FF4D00]/40 hover:text-[#0D0E12]"}`}>{item}</button>)}</div>
          <div className="flex items-center gap-2"><span className="mr-2 font-mono text-[8px] tabular-nums tracking-[0.12em] text-[#818894]">{String((activeIndex % filtered.length) + 1).padStart(2, "0")} / {String(filtered.length).padStart(2, "0")}</span><button type="button" aria-label="Previous review" onClick={() => changeReview(-1)} className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white/70 transition-colors hover:border-[#FF4D00] hover:text-[#FF4D00]"><ArrowLeft size={16} /></button><button type="button" aria-label="Next review" onClick={() => changeReview(1)} className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0D0E12] text-white transition-colors hover:bg-[#FF4D00]" data-cursor="drag"><ArrowRight size={16} /></button></div>
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-[1.2fr_.8fr]">
          <div data-cursor="drag" className="relative min-h-[330px] overflow-hidden rounded-[26px] border border-black/[0.06] bg-white/90 px-12 py-6 shadow-[0_20px_55px_rgba(13,14,18,.07)] backdrop-blur-xl sm:min-h-[360px] sm:px-20 sm:py-9">
            <Quote aria-hidden="true" className="absolute right-6 top-5 h-20 w-20 text-[#FF4D00]/[0.07] sm:right-10 sm:top-8 sm:h-28 sm:w-28" strokeWidth={1.2} />
            <button type="button" aria-label="Previous review" onClick={() => changeReview(-1)} className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-black/10 bg-white/90 text-[#0D0E12] shadow-sm transition-colors hover:border-[#FF4D00] hover:text-[#FF4D00] sm:left-5"><ArrowLeft size={17} /></button>
            <button type="button" aria-label="Next review" onClick={() => changeReview(1)} className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#0D0E12] text-white shadow-sm transition-colors hover:bg-[#FF4D00] sm:right-5"><ArrowRight size={17} /></button>
            <AnimatePresence mode="wait" initial={false}>
              <motion.article key={`${filter}-${activeIndex}`} initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={reduceMotion ? undefined : { opacity: 0, y: -8 }} transition={{ duration: 0.28 }} aria-live="polite" className="relative flex h-full min-h-[278px] flex-col">
                <div className="flex items-center gap-1" aria-label="5 out of 5 stars">{Array.from({ length: 5 }, (_, index) => <Star key={index} size={14} fill="#FF4D00" strokeWidth={0} />)}<span className="ml-2 font-mono text-[9px] font-semibold tabular-nums text-[#0D0E12]">5.0</span></div>
                <div className="mt-5 flex flex-wrap items-center gap-2"><span className="rounded-full bg-[#FF4D00]/[0.09] px-3 py-1.5 font-accent text-[8px] font-bold tracking-[0.08em] text-[#D94308]">{review.trip}</span><span className="inline-flex items-center gap-1 rounded-full border border-black/[0.07] bg-white/80 px-2.5 py-1.5 font-accent text-[7px] font-bold tracking-[0.07em] text-[#68707D]"><ShieldCheck size={11} className="text-[#FF4D00]" />SAMPLE REVIEW</span></div>
                <blockquote className="mt-5 max-w-[760px] font-sans text-[clamp(1.05rem,2.5vw,1.55rem)] font-medium leading-[1.55] tracking-[-0.025em] text-[#242A34]">“{review.quote}”</blockquote>
                <div className="mt-auto flex items-end justify-between gap-4 border-t border-black/[0.07] pt-5"><div><p className="font-display text-base font-bold tracking-[-0.03em]">{review.reviewer}</p><p className="mt-1 font-sans text-[10px] text-[#777F8B]">{review.role} <span className="px-1 text-[#FF4D00]">·</span> {review.city}</p></div><span className="hidden rounded-full border border-black/[0.07] px-3 py-2 font-mono text-[7px] tabular-nums tracking-[0.1em] text-[#818894] sm:inline-flex">MYRIDE.PK / CLIENT NOTE</span></div>
              </motion.article>
            </AnimatePresence>
          </div>

          <aside className="flex flex-col justify-between overflow-hidden rounded-[26px] bg-[#0D0E12] p-6 text-white sm:p-8">
            <div><p className="font-accent text-[8px] font-bold tracking-[0.19em] text-[#FF4D00]">TRUST, BUILT ONE TRIP AT A TIME</p><h3 className="mt-4 max-w-[380px] font-display text-[clamp(1.65rem,3vw,2.5rem)] font-bold uppercase leading-[.98] tracking-[-0.055em]">GOOD SERVICE SHOULD FEEL <span className="text-[#FF4D00]">EFFORTLESS.</span></h3><p className="mt-4 max-w-[380px] font-sans text-[12px] leading-6 text-white/55">From the first message to the final drop-off, our team keeps your journey moving with care.</p></div>
            <div className="mt-8 grid grid-cols-3 divide-x divide-white/10 border-y border-white/10 py-4"><div className="pr-2"><p className="font-mono text-[15px] font-semibold tabular-nums text-white">24/7</p><p className="mt-1 font-accent text-[7px] font-bold tracking-[0.1em] text-white/40">DISPATCH</p></div><div className="px-3"><p className="font-mono text-[15px] font-semibold tabular-nums text-white">100%</p><p className="mt-1 font-accent text-[7px] font-bold tracking-[0.1em] text-white/40">LAHORE FOCUS</p></div><div className="pl-3"><p className="font-mono text-[15px] font-semibold tabular-nums text-[#FF4D00]">4.9★</p><p className="mt-1 font-accent text-[7px] font-bold tracking-[0.1em] text-white/40">CLIENT RATING</p></div></div>
          </aside>
        </div>
      </div>
    </section>
  );
}
