"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type FormEvent, type PointerEvent as ReactPointerEvent } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { ArrowRight, ArrowUpRight, CarFront, Check, Clock3, Gauge, MapPin, MessageCircle, ShieldCheck, X } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Magnetic } from "@/components/ui/Magnetic";
import { VelocityMarquee } from "@/components/ui/KineticText";
import { buildWhatsAppMessageUrl } from "@/config/booking";

gsap.registerPlugin(ScrollTrigger);

const cityLocations = [
  { city: "Lahore", area: "Mian Plaza · Civic Centre, Johar Town", address: "Mian Plaza, Main Blvd, Johar, Civic Centre Block D 2 Phase 1 Town, Lahore, 54782", coordinates: "31.462854°N 74.288250°E" },
] as const;

function QuickBooking({ onClose }: { onClose: () => void }) {
  const [city, setCity] = useState("Lahore");
  const [date, setDate] = useState("");
  const [duration, setDuration] = useState("1 day");
  const [drive, setDrive] = useState("Self-Drive");
  const [ready, setReady] = useState(false);
  const message = `Hello MyRide.pk, please share a quote for a Honda Civic RS. Pickup: ${city}${date ? ` on ${date}` : ""}. Duration: ${duration}. Mode: ${drive}.`;
  const whatsappUrl = buildWhatsAppMessageUrl(message);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setReady(true);
  };

  return (
    <AnimatePresence>
      <motion.div className="fixed inset-0 z-[110] flex justify-end bg-[#0D0E12]/35 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
        <motion.section role="dialog" aria-modal="true" aria-labelledby="quick-booking-title" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ duration: 0.42, ease: [0.76, 0, 0.24, 1] }} className="h-full w-full max-w-[520px] overflow-y-auto rounded-l-[28px] bg-white/95 p-6 shadow-[-25px_0_90px_rgba(13,14,18,.22)] backdrop-blur-2xl sm:p-10">
          <div className="flex items-start justify-between"><div><p className="font-accent text-[9px] font-bold tracking-[0.22em] text-[#FF4D00]">MYRIDE.PK / QUICK ENQUIRY</p><h2 id="quick-booking-title" className="mt-2 font-display text-2xl font-bold tracking-[-0.045em] text-[#0D0E12]">Let’s plan your ride.</h2><p className="mt-1 font-sans text-xs text-[#646873]">Honda Civic RS · self-drive or chauffeur</p></div><button type="button" aria-label="Close booking" onClick={onClose} className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 text-[#0D0E12]"><X size={16} /></button></div>
          <form onSubmit={handleSubmit} className="mt-7 grid gap-4 sm:grid-cols-2">
            <label className="flex flex-col gap-1.5 font-accent text-[8px] font-bold tracking-[0.16em] text-[#646873]">PICKUP CITY<select value={city} onChange={(event) => setCity(event.target.value)} className="h-11 rounded-lg border border-black/10 bg-[#F3F5F8] px-3 font-sans text-xs font-normal tracking-normal text-[#0D0E12] outline-none focus:border-[#FF4D00]"><option>Lahore</option></select></label>
            <label className="flex flex-col gap-1.5 font-accent text-[8px] font-bold tracking-[0.16em] text-[#646873]">PICKUP DATE<input type="date" value={date} onChange={(event) => setDate(event.target.value)} className="h-11 rounded-lg border border-black/10 bg-[#F3F5F8] px-3 font-mono text-xs font-normal tracking-normal text-[#0D0E12] outline-none [color-scheme:light] focus:border-[#FF4D00]" /></label>
            <label className="flex flex-col gap-1.5 font-accent text-[8px] font-bold tracking-[0.16em] text-[#646873]">DURATION<select value={duration} onChange={(event) => setDuration(event.target.value)} className="h-11 rounded-lg border border-black/10 bg-[#F3F5F8] px-3 font-sans text-xs font-normal tracking-normal text-[#0D0E12] outline-none focus:border-[#FF4D00]"><option>1 day</option><option>2–3 days</option><option>1 week</option><option>Monthly</option></select></label>
            <label className="flex flex-col gap-1.5 font-accent text-[8px] font-bold tracking-[0.16em] text-[#646873]">SERVICE TYPE<select value={drive} onChange={(event) => setDrive(event.target.value)} className="h-11 rounded-lg border border-black/10 bg-[#F3F5F8] px-3 font-sans text-xs font-normal tracking-normal text-[#0D0E12] outline-none focus:border-[#FF4D00]"><option>Self-Drive</option><option>Chauffeur</option><option>Airport Transfer</option></select></label>
            <button type="submit" className="mt-1 flex h-12 items-center justify-center gap-2 rounded-full bg-[#FF4D00] font-accent text-[10px] font-bold tracking-[0.12em] text-white transition-colors hover:bg-[#E04300] sm:col-span-2">{ready ? <><Check size={15} /> ENQUIRY READY</> : <>CONTINUE TO QUOTE <ArrowRight size={14} /></>}</button>
            {ready && <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex h-11 items-center justify-center gap-2 rounded-full border border-[#0D0E12]/15 font-accent text-[9px] font-bold tracking-[0.12em] text-[#0D0E12] hover:border-[#25D366] hover:text-[#15803D] sm:col-span-2"><MessageCircle size={14} /> CONTINUE IN WHATSAPP <ArrowUpRight size={13} /></a>}
          </form>
          <p className="mt-5 font-sans text-[10px] leading-5 text-[#858994]">A MyRide concierge will confirm the vehicle, pickup details and final rate.</p>
        </motion.section>
      </motion.div>
    </AnimatePresence>
  );
}

export function HeroSection() {
  const [quickOpen, setQuickOpen] = useState(false);
  const [heroImageFailed, setHeroImageFailed] = useState(false);
  const hero = useRef<HTMLElement>(null);
  const studioImage = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const underline = useRef<HTMLSpanElement>(null);
  const underlineText = useRef<HTMLSpanElement>(null);
  const [carHovered, setCarHovered] = useState(false);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const spotlightX = useSpring(pointerX, { stiffness: 70, damping: 24, mass: 0.8 });
  const spotlightY = useSpring(pointerY, { stiffness: 70, damping: 24, mass: 0.8 });
  const carX = useMotionValue(0);
  const carY = useMotionValue(0);
  const carRotateX = useSpring(useTransform(carY, [-1, 1], [4, -4]), { stiffness: 120, damping: 20, mass: 0.6 });
  const carRotateY = useSpring(useTransform(carX, [-1, 1], [-4, 4]), { stiffness: 120, damping: 20, mass: 0.6 });
  const reducedMotion = useReducedMotion();
  const location = cityLocations[0];

  useEffect(() => {
    const heroNode = hero.current;
    const imageNode = studioImage.current;
    const contentNode = content.current;
    if (!heroNode || !imageNode || !contentNode) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(imageNode, { autoAlpha: 1, y: 0, scale: 1 });
      gsap.set(contentNode.querySelectorAll("[data-hero-reveal], [data-hero-headline]"), { autoAlpha: 1, y: 0 });
      if (underline.current) gsap.set(underline.current, { scaleX: 1 });
      return;
    }

    const context = gsap.context(() => {
      const entrance = gsap.timeline();
      entrance.fromTo(imageNode, { y: 70, scale: 0.96, autoAlpha: 0 }, { y: 0, scale: 1, autoAlpha: 1, duration: 1.2, ease: "power4.out" }, 0);
      entrance.fromTo(contentNode.querySelectorAll("[data-hero-reveal]"), { y: 18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.75, stagger: 0.09, ease: "power4.out" }, 0.18);
      entrance.fromTo(contentNode.querySelectorAll("[data-hero-headline]"), { yPercent: 105, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 1.05, stagger: 0.14, ease: "power4.out" }, 0.3);
      if (underline.current) entrance.to(underline.current, { scaleX: 1, duration: 0.65, ease: "power3.out" }, 1.35);
      gsap.to(imageNode, { y: -24, ease: "none", scrollTrigger: { trigger: heroNode, start: "top top", end: "bottom top", scrub: 1 } });
    }, heroNode);

    return () => context.revert();
  }, []);

  useEffect(() => {
    const textNode = underlineText.current;
    const lineNode = underline.current;
    if (!textNode || !lineNode) return;

    const measureLine = () => {
      const range = document.createRange();
      range.selectNodeContents(textNode);
      const width = Math.max(0, ...Array.from(range.getClientRects(), (rect) => rect.width));
      lineNode.style.width = `${width}px`;
    };

    measureLine();
    const observer = new ResizeObserver(measureLine);
    observer.observe(textNode);
    void document.fonts?.ready.then(measureLine);

    return () => observer.disconnect();
  }, []);

  const handlePointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    if (reducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set(event.clientX - rect.left - rect.width / 2);
    pointerY.set(event.clientY - rect.top - rect.height / 2);
  };

  const handleCarMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    carX.set(((event.clientX - rect.left) / rect.width - 0.5) * 2);
    carY.set(((event.clientY - rect.top) / rect.height - 0.5) * 2);
    setCarHovered(true);
  };

  return (
    <>
      <main id="home" ref={hero} onPointerMove={handlePointerMove} className="relative isolate min-h-[calc(100svh-80px)] overflow-hidden bg-[linear-gradient(135deg,#F4F6F9_0%,#E7ECF3_52%,#DCE3EE_100%)] text-[#0D0E12] lg:min-h-[calc(100svh-80px)]">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_48%_42%,rgba(255,255,255,.44)_0%,transparent_48%),linear-gradient(135deg,#F4F6F9_0%,#E7ECF3_52%,#DCE3EE_100%)]" />
        {!reducedMotion && <motion.div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 z-0 hidden h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,.48)_0%,rgba(255,77,0,.055)_24%,transparent_68%)] blur-2xl lg:block" style={{ x: spotlightX, y: spotlightY, marginLeft: -250, marginTop: -250, willChange: "transform" }} />}
        <motion.div ref={studioImage} className="pointer-events-none absolute inset-0 z-0 hidden lg:block" style={{ maskImage: "linear-gradient(90deg, transparent 0%, #000 7%, #000 93%, transparent 100%)" }}>
          {!heroImageFailed ? <Image src="/images/hero-civic-top.png" alt="Overhead studio view of a white Honda Civic" fill priority sizes="(min-width: 1024px) 100vw, 1px" className="object-cover object-center mix-blend-multiply" onError={() => setHeroImageFailed(true)} /> : <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,rgba(255,255,255,.72),transparent_58%)]" />}
        </motion.div>
        <div className="pointer-events-none absolute inset-0 z-0 hidden bg-[linear-gradient(90deg,rgba(244,246,249,.18)_0%,transparent_30%,transparent_70%,rgba(220,227,238,.1)_100%)] lg:block" />

        <div ref={content} className="relative z-[1] mx-auto grid min-h-[calc(100svh-80px)] max-w-[1720px] grid-cols-1 items-center gap-5 px-5 pb-8 pt-8 sm:px-8 lg:grid-cols-12 lg:gap-3 lg:px-9 lg:py-7 xl:px-12 2xl:px-16">
          <section className="relative z-[2] order-1 min-w-0 lg:col-span-4 lg:pr-7 xl:pr-12">
            <div data-hero-reveal className="mb-5 inline-flex items-center rounded-full bg-[#0D0E12] px-3.5 py-1.5 font-accent text-[8px] font-bold uppercase tracking-[0.15em] text-white sm:text-[9px]">
              MYRIDE.PK <span className="px-1.5 text-[#FF4D00]">•</span> PAKISTAN&apos;S PREMIER CAR RENTAL
            </div>

            <h1 className="w-full max-w-full pr-2 font-display text-[clamp(1.35rem,1.9vw,2.3rem)] font-extrabold uppercase leading-[1.02] tracking-[-0.04em] text-[#0D0E12]">
              <span className="block w-full max-w-full overflow-x-visible overflow-y-clip pb-1">
                <span data-hero-headline className="block w-fit max-w-full">GO EVERYWHERE.</span>
              </span>
              <span className="mt-1 block w-full max-w-full overflow-x-visible overflow-y-clip pb-1 text-[#FF4D00]">
                <span className="block w-fit max-w-full">
                  <span ref={underlineText} data-hero-headline className="block w-fit max-w-full">MOVE ANYTHING.</span>
                  <span ref={underline} className="mt-2 block h-[2px] w-full origin-left scale-x-0 bg-[#FF4D00]" />
                </span>
              </span>
            </h1>

              <p data-hero-reveal className="mt-6 max-w-[430px] font-sans text-[12px] leading-[1.85] text-[#4B5160] sm:text-[13px]">
              24/7 reliable rent-a-car service across Lahore. Whether you need a self-drive executive sedan, a uniformed chauffeur, airport transfer, or intercity travel — we deliver spotless vehicles to your doorstep.
            </p>

            <div data-hero-reveal className="mt-5 space-y-2 font-mono text-[8px] uppercase tracking-[0.12em] text-[#0D0E12] sm:text-[9px]">
              <p className="flex items-center gap-2"><Check size={12} className="shrink-0 text-[#FF4D00]" />24/7 Dispatch &amp; Support</p>
              <p className="flex items-center gap-2"><Check size={12} className="shrink-0 text-[#FF4D00]" />Self-Drive &amp; Chauffeur</p>
              <p className="flex items-center gap-2"><Check size={12} className="shrink-0 text-[#FF4D00]" />Lahore-wide Delivery</p>
            </div>

            <div data-hero-reveal className="mt-5 flex flex-wrap items-center gap-2 rounded-xl border border-black/[0.06] bg-white/70 px-3 py-2.5 shadow-sm backdrop-blur-md sm:gap-3 sm:px-4">
              <span className="flex items-center gap-1.5 font-mono text-[7px] font-medium tracking-[0.06em] sm:text-[8px]"><i className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />24/7 DISPATCH ACTIVE</span><span className="h-4 w-px bg-black/10" /><span className="whitespace-nowrap font-mono text-[7px] font-medium tabular-nums tracking-[0.04em] sm:text-[8px]">4.9★ RATED SERVICE</span><span className="hidden h-4 w-px bg-black/10 sm:block" /><span className="hidden whitespace-nowrap font-mono text-[8px] font-medium tabular-nums tracking-[0.04em] sm:block">15-MIN RESPONSE</span>
            </div>

            <div data-hero-reveal className="mt-4 flex flex-wrap items-center gap-3">
              <Magnetic strength={0.2}>
                <button type="button" data-cursor="reserve" data-cursor-text="RESERVE" onClick={() => setQuickOpen(true)} className="group relative flex h-[48px] items-center gap-2.5 overflow-hidden rounded-full bg-[#FF4D00] px-6 font-accent text-[9px] font-semibold tracking-[0.12em] text-white shadow-[0_10px_24px_rgba(255,77,0,.24)] transition-colors hover:bg-[#E04300]">
                  <span className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 group-hover:translate-x-[450%]" /><span className="relative">BOOK YOUR RIDE</span><ArrowUpRight size={15} className="relative transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                </button>
              </Magnetic>
              <a href="#fleet" data-cursor="fleet" data-cursor-text="INSPECT" className="flex h-[48px] items-center gap-2 rounded-full bg-[#0D0E12] px-5 font-accent text-[9px] font-medium tracking-[0.1em] text-white transition-colors hover:bg-[#1E2028]">
                EXPLORE FLEET <ArrowRight size={14} className="text-[#FF4D00]" />
              </a>
            </div>

            <div data-hero-reveal className="mt-7 flex items-center gap-2 font-accent text-[8px] font-semibold tracking-[0.13em] text-[#646873]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF4D00]" /> LAHORE · PAKISTAN
            </div>
          </section>

          {/* The supplied photograph carries the center vehicle on desktop; this mobile stage keeps it prominent when the layout stacks. */}
          <motion.div data-cursor="fleet" data-cursor-text="INSPECT" onPointerMove={handleCarMove} onPointerLeave={() => { carX.set(0); carY.set(0); setCarHovered(false); }} style={{ rotateX: carRotateX, rotateY: carRotateY, transformPerspective: 1400 }} className="relative order-2 -mx-5 h-[38svh] min-h-[270px] overflow-hidden sm:-mx-8 sm:h-[43svh] lg:col-span-4 lg:mx-0 lg:h-full lg:min-h-[520px] lg:bg-transparent">
            {!heroImageFailed ? <Image src="/images/hero-civic-top.png" alt="Overhead studio view of a white Honda Civic" fill sizes="(max-width: 1023px) 100vw, 1px" className="object-cover object-center mix-blend-multiply lg:hidden" onError={() => setHeroImageFailed(true)} /> : <div className="flex h-full items-center justify-center bg-[radial-gradient(ellipse_at_50%_50%,#fff,transparent_72%)] text-[#0D0E12]/25"><CarFront size={118} strokeWidth={0.8} aria-label="Honda Civic" /></div>}
            <div className="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden="true">
              <span className="absolute left-1/2 top-1/2 h-[min(620px,78vh)] w-[min(620px,78vh)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#0D0E12]/[0.045]" />
              <span className="absolute left-1/2 top-0 h-[10%] w-px -translate-x-1/2 bg-[#0D0E12]/[0.045]" /><span className="absolute bottom-0 left-1/2 h-[10%] w-px -translate-x-1/2 bg-[#0D0E12]/[0.045]" />
              {[["left-3 top-3", "┌"], ["right-3 top-3", "┐"], ["bottom-3 left-3", "└"], ["bottom-3 right-3", "┘"]].map(([position, mark]) => <span key={position} className={`absolute ${position} font-mono text-[10px] text-slate-500/45`}>{mark}</span>)}
              <motion.span animate={{ opacity: carHovered ? [0.15, 0.52, 0.15] : 0.08, scale: carHovered ? [0.9, 1.1, 0.9] : 1 }} transition={{ duration: 2.2, repeat: carHovered ? Infinity : 0 }} className="absolute left-[39%] top-[13%] h-5 w-12 rounded-full bg-white blur-md" />
              <motion.span animate={{ opacity: carHovered ? [0.12, 0.42, 0.12] : 0.07 }} transition={{ duration: 2, repeat: carHovered ? Infinity : 0 }} className="absolute bottom-[12%] left-[39%] h-3 w-12 rounded-full bg-[#FF4D00] blur-md" />
            </div>
            <div className="absolute left-1/2 top-4 hidden -translate-x-1/2 whitespace-nowrap rounded-full border border-white/75 bg-white/65 px-3 py-1.5 font-mono text-[8px] tracking-[0.15em] text-[#0D0E12]/60 shadow-sm backdrop-blur-md lg:block">MYRIDE.PK <span className="text-[#FF4D00]">/</span> STUDIO 01</div>
          </motion.div>

          <section id="hero-fleet-highlights" aria-label="Featured car highlights and locations" className="order-3 grid gap-3 sm:grid-cols-2 lg:col-span-4 lg:pl-3 xl:pl-7">
            <motion.div data-hero-reveal whileHover={reducedMotion ? undefined : { y: -4 }} transition={{ type: "spring", stiffness: 280, damping: 22 }} className="group relative overflow-hidden rounded-2xl border border-white bg-white/85 p-4 shadow-[0_14px_34px_rgba(13,14,18,.06)] after:absolute after:inset-x-0 after:top-0 after:h-[2px] after:origin-left after:scale-x-0 after:bg-[#FF4D00] after:transition-transform after:duration-300 hover:after:scale-x-100 sm:min-h-[116px] sm:p-5">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#FF4D00]/[0.09] text-[#FF4D00] transition-transform duration-300 group-hover:rotate-6"><CarFront size={15} /></span>
              <p className="mt-4 font-display text-[14px] font-bold leading-tight tracking-[-0.025em] text-[#0D0E12]">Honda Civic RS</p><p className="mt-1 font-accent text-[8px] font-medium tracking-[0.13em] text-[#646873]">EXECUTIVE SEDAN</p>
            </motion.div>
            <motion.div data-hero-reveal whileHover={reducedMotion ? undefined : { y: -4 }} transition={{ type: "spring", stiffness: 280, damping: 22 }} className="group relative overflow-hidden rounded-2xl border border-white bg-white/85 p-4 shadow-[0_14px_34px_rgba(13,14,18,.06)] after:absolute after:inset-x-0 after:top-0 after:h-[2px] after:origin-left after:scale-x-0 after:bg-[#FF4D00] after:transition-transform after:duration-300 hover:after:scale-x-100 sm:min-h-[116px] sm:p-5">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#0D0E12]/[0.045] text-[#0D0E12] transition-transform duration-300 group-hover:rotate-6"><Gauge size={15} /></span>
              <p className="mt-4 font-display text-[14px] font-bold leading-tight tracking-[-0.025em] text-[#0D0E12]">Automatic · AC</p><p className="mt-1 font-accent text-[8px] font-medium tracking-[0.13em] text-[#646873]">5 SEATER LUXURY</p>
            </motion.div>
            <motion.div data-hero-reveal whileHover={reducedMotion ? undefined : { y: -4 }} transition={{ type: "spring", stiffness: 280, damping: 22 }} className="group relative overflow-hidden rounded-2xl border border-white bg-white/85 p-4 shadow-[0_14px_34px_rgba(13,14,18,.06)] after:absolute after:inset-x-0 after:top-0 after:h-[2px] after:origin-left after:scale-x-0 after:bg-[#FF4D00] after:transition-transform after:duration-300 hover:after:scale-x-100 sm:min-h-[116px] sm:p-5">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#FF4D00]/[0.09] text-[#FF4D00] transition-transform duration-300 group-hover:-rotate-6"><ShieldCheck size={15} /></span>
              <p className="mt-4 font-display text-[14px] font-bold leading-tight tracking-[-0.025em] text-[#0D0E12]">Daily / Weekly</p><p className="mt-1 font-accent text-[8px] font-medium tracking-[0.13em] text-[#646873]">SELF OR CHAUFFEUR</p>
            </motion.div>
            <motion.div data-hero-reveal whileHover={reducedMotion ? undefined : { y: -4 }} transition={{ type: "spring", stiffness: 280, damping: 22 }} className="group relative overflow-hidden rounded-2xl border border-white bg-white/85 p-4 shadow-[0_14px_34px_rgba(13,14,18,.06)] after:absolute after:inset-x-0 after:top-0 after:h-[2px] after:origin-left after:scale-x-0 after:bg-[#FF4D00] after:transition-transform after:duration-300 hover:after:scale-x-100 sm:min-h-[116px] sm:p-5">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#0D0E12]/[0.045] text-[#0D0E12] transition-transform duration-300 group-hover:rotate-6"><Clock3 size={15} /></span>
              <p className="mt-4 font-display text-[14px] font-bold leading-tight tracking-[-0.025em] text-[#0D0E12]">24/7 Active</p><p className="mt-1 font-accent text-[8px] font-medium tracking-[0.13em] text-[#646873]">AIRPORT &amp; INTERCITY</p>
            </motion.div>

            <div data-hero-reveal id="hero-location-card" role="group" aria-label={`${location.city} MyRide hub location`} className="group relative col-span-1 flex min-h-[184px] flex-col justify-between overflow-hidden rounded-2xl border border-white bg-white/90 p-4 shadow-[0_16px_40px_rgba(13,14,18,.07)] backdrop-blur-xl sm:col-span-2 sm:min-h-[186px] sm:p-5">
              <svg aria-hidden="true" viewBox="0 0 500 200" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full opacity-50"><path d="M-20 30 520 140M-20 82 520 10M-20 170 520 74M80-20l90 240M210-20l-30 240M390-20 280 220M470-20 360 220" fill="none" stroke="#0D0E12" strokeOpacity=".07" strokeWidth="1"/></svg>
              <div className="pointer-events-none absolute -right-5 -top-9 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(255,77,0,.09)_0%,rgba(255,77,0,.03)_42%,transparent_70%)]" />
              <div aria-hidden="true" className="pointer-events-none absolute left-[53%] top-[48%] h-14 w-14 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#FF4D00]/20" />
              <div className="relative flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="relative mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FF4D00]/[0.08] text-[#FF4D00]">
                    <MapPin size={19} />
                    <span className="absolute inset-0 animate-ping rounded-xl border border-[#FF4D00]/30" /><span className="absolute -inset-2 animate-ping rounded-full border border-[#FF4D00]/15 [animation-delay:500ms]" />
                  </div>
                  <div><p className="font-accent text-[8px] font-bold tracking-[0.17em] text-[#646873]">OUR LOCATION / MYRIDE.PK</p><p className="mt-1 font-display text-[13px] font-bold leading-tight tracking-[-0.02em] text-[#0D0E12] sm:text-[14px]">Main Hub — {location.city}, Pakistan</p><p className="mt-1 font-sans text-[9px] text-[#646873]">{location.area}</p><p className="mt-1 max-w-[280px] font-sans text-[8px] leading-relaxed text-[#646873]">{location.address}</p><AnimatePresence mode="wait"><motion.p key={location.city} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} className="mt-1 font-mono text-[7px] tabular-nums tracking-[0.06em] text-[#646873]/80">{location.coordinates}</motion.p></AnimatePresence></div>
                </div>
                <span className="relative inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FF4D00]/[0.08] text-[#FF4D00]"><MapPin size={15} /></span>
              </div>
              <div className="relative flex flex-wrap items-end justify-between gap-3">
                <span className="rounded-full bg-[#F3F5F8] px-3 py-2 font-accent text-[7px] font-bold tracking-[0.08em] text-[#0D0E12]">LAHORE</span>
                <a href="#locations" className="flex h-8 items-center gap-2 rounded-full border border-[#0D0E12]/10 px-3 font-accent text-[7px] font-bold tracking-[0.09em] text-[#0D0E12] transition-colors hover:border-[#FF4D00] hover:text-[#FF4D00] sm:text-[8px]">VIEW HUB DETAILS <ArrowUpRight size={12} className="text-[#FF4D00]" /></a>
              </div>
            </div>
          </section>
        </div>

        <footer className="relative z-[1] mx-auto flex w-full max-w-[1720px] items-center justify-between border-t border-[#0D0E12]/[0.08] px-5 py-3 font-mono text-[7px] tracking-[0.13em] text-[#646873]/80 sm:px-8 lg:px-9 xl:px-12 2xl:px-16">
          <span>GO EVERYWHERE <i className="px-1 text-[#FF4D00]">|</i> MOVE ANYTHING</span><a href={buildWhatsAppMessageUrl("Hello MyRide.pk, I would like to enquire about a rental.")} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 transition-colors hover:text-[#0D0E12]">24/7 MYRIDE CONCIERGE <ArrowUpRight size={10} className="text-[#FF4D00]" /></a>
        </footer>
      </main>
      <div className="border-t border-black/[0.07] bg-white/45 py-3 text-[9px] text-[#0D0E12]/75 backdrop-blur-md sm:text-[10px]" aria-label="MyRide services and locations ticker"><VelocityMarquee text="MYRIDE.PK • GO EVERYWHERE • MOVE ANYTHING • SELF-DRIVE & CHAUFFEUR • 24/7 AIRPORT TRANSFERS • LAHORE •" speed={30} className="py-0.5" /></div>

      <AnimatePresence>{quickOpen && <QuickBooking onClose={() => setQuickOpen(false)} />}</AnimatePresence>
    </>
  );
}
