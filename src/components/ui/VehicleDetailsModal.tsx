"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Armchair, ArrowLeft, ArrowRight, BadgeCheck, CarFront, Check, Fuel, Gauge, Luggage, MapPin, MessageCircle, ShieldCheck, Snowflake, X } from "lucide-react";
import { buildWhatsAppBookingUrl } from "@/config/booking";
import type { FleetVehicle } from "@/data/fleetData";
import { Magnetic } from "@/components/ui/Magnetic";

function formatPKR(value: number) {
  return new Intl.NumberFormat("en-PK", { maximumFractionDigits: 0 }).format(value);
}

function photoLabel(label: string) {
  if (label.toLowerCase().includes("interior")) return "INTERIOR CABIN";
  if (label.toLowerCase().includes("rear")) return "REAR PROFILE";
  return "FRONT 3/4";
}

function GalleryPlaceholder({ vehicle, label }: { vehicle: FleetVehicle; label: string }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_45%,#F8FAFC_0%,#E6ECF4_75%,#DCE3EE_100%)]">
      <div aria-hidden="true" className="absolute inset-0 opacity-35 [background-image:linear-gradient(135deg,transparent_48%,rgba(13,14,18,.055)_49%,transparent_50%),linear-gradient(45deg,transparent_48%,rgba(13,14,18,.04)_49%,transparent_50%)] [background-size:84px_84px]" />
      <span className="absolute bottom-[19%] left-[20%] right-[20%] h-[5%] rounded-[50%] bg-[#0D0E12]/15 blur-xl" />
      <span className="absolute left-5 top-5 font-mono text-[8px] tracking-[0.2em] text-[#0D0E12]/40">MYRIDE / FLEET ARCHIVE</span>
      <CarFront aria-hidden="true" strokeWidth={0.7} className="relative h-24 w-24 text-[#0D0E12]/20 sm:h-32 sm:w-32" />
      <p className="relative mt-3 font-display text-lg font-bold tracking-[-0.04em] text-[#0D0E12]/70">{vehicle.name}</p>
      <p className="relative mt-1 font-accent text-[8px] font-semibold uppercase tracking-[0.18em] text-[#646873]">{label} · IMAGE PENDING</p>
    </div>
  );
}

export function VehicleDetailsModal({ vehicle, city, onClose }: { vehicle: FleetVehicle; city: string; onClose: () => void }) {
  const [activePhoto, setActivePhoto] = useState(0);
  const [serviceMode, setServiceMode] = useState<"Self-Drive" | "With Chauffeur">("Self-Drive");
  const [failedImage, setFailedImage] = useState<string | null>(null);
  const reduceMotion = useReducedMotion();

  const currentPhoto = vehicle.images[activePhoto] ?? vehicle.images[0];
  const imageFailed = Boolean(currentPhoto?.url && failedImage === currentPhoto.url);
  const dailyRate = vehicle.dailyRate + (serviceMode === "With Chauffeur" ? vehicle.chauffeurAddonPerDay : 0);
  const bookingUrl = buildWhatsAppBookingUrl({ carName: vehicle.name, category: vehicle.category, city, serviceMode, ratePerDay: dailyRate });

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") setActivePhoto((index) => (index - 1 + vehicle.images.length) % vehicle.images.length);
      if (event.key === "ArrowRight") setActivePhoto((index) => (index + 1) % vehicle.images.length);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose, vehicle.images.length]);

  const changePhoto = (direction: -1 | 1) => {
    setActivePhoto((index) => (index + direction + vehicle.images.length) % vehicle.images.length);
  };

  const specItems = [
    { label: "SEATING", value: `${vehicle.seats} Passengers`, icon: Armchair },
    { label: "TRANSMISSION", value: vehicle.transmission, icon: Gauge },
    { label: "ENGINE / FUEL", value: `${vehicle.engine} · ${vehicle.fuelType}`, icon: Fuel },
    { label: "LUGGAGE", value: `${vehicle.luggageBags} Bags`, icon: Luggage },
    { label: "CLIMATE", value: vehicle.ac ? "Air conditioning" : "No air conditioning", icon: Snowflake },
    { label: "DAILY ALLOWANCE", value: vehicle.mileageLimit, icon: CarFront },
    { label: "SECURITY DEPOSIT", value: `PKR ${formatPKR(vehicle.securityDeposit)}`, icon: BadgeCheck },
    { label: "INSURANCE COVER", value: vehicle.insurance, icon: ShieldCheck },
  ];

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      <motion.div className="fixed inset-0 z-[120] flex items-center justify-center bg-[#0D0E12]/55 p-3 backdrop-blur-md sm:p-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
        <motion.section role="dialog" aria-modal="true" aria-labelledby="vehicle-detail-title" initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.97, y: reduceMotion ? 0 : 12 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: reduceMotion ? 1 : 0.985, y: reduceMotion ? 0 : 8 }} transition={{ type: "spring", stiffness: 260, damping: 27, mass: 0.8 }} className="grid max-h-[92vh] w-[94vw] max-w-5xl grid-cols-1 overflow-y-auto rounded-3xl border border-white bg-white text-[#0D0E12] shadow-[0_32px_90px_rgba(13,14,18,0.22)] lg:h-[min(88vh,820px)] lg:grid-cols-12 lg:overflow-hidden">
          <div className="flex min-w-0 flex-col border-b border-black/[0.06] p-4 sm:p-6 lg:col-span-6 lg:h-full lg:border-b-0 lg:border-r lg:p-7">
            <div className="relative aspect-[16/11] min-h-[240px] overflow-hidden rounded-2xl bg-[radial-gradient(circle_at_50%_45%,#F8FAFC_0%,#E6ECF4_75%,#DCE3EE_100%)] lg:aspect-auto lg:min-h-0 lg:flex-1">
              <span aria-hidden="true" className="pointer-events-none absolute bottom-[16%] left-[20%] right-[20%] z-[1] h-[5%] rounded-[50%] bg-[#0D0E12]/15 blur-xl" />
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={`${vehicle.id}-${activePhoto}`} initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: reduceMotion ? 1 : 0.99 }} transition={{ duration: reduceMotion ? 0 : 0.32, ease: [0.22, 1, 0.36, 1] }} className="absolute inset-0">
                  {currentPhoto?.url && !imageFailed ? <Image src={currentPhoto.url} alt={`${vehicle.name} — ${currentPhoto.label}`} fill sizes="(max-width: 1023px) 94vw, 42vw" className="max-h-full max-w-full object-contain p-6 sm:p-8 lg:p-10" onError={() => setFailedImage(currentPhoto.url)} /> : <GalleryPlaceholder vehicle={vehicle} label={currentPhoto?.label ?? "Studio view"} />}
                </motion.div>
              </AnimatePresence>

              <div className="pointer-events-none absolute inset-x-0 top-0 z-[2] flex items-start justify-between gap-2 p-3 sm:p-4"><span className="rounded-full border border-white/80 bg-white/90 px-3 py-1.5 font-accent text-[8px] font-bold tracking-[0.12em] text-[#0D0E12] shadow-sm">{vehicle.category}</span><span className="flex items-center gap-1.5 rounded-full border border-white/80 bg-white/90 px-3 py-1.5 font-accent text-[8px] font-semibold tracking-[0.08em] text-[#263444] shadow-sm"><i className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />{vehicle.available ? "AVAILABLE NOW" : "ON REQUEST"}</span></div>

              {vehicle.images.length > 1 && <div className="absolute inset-x-0 bottom-0 z-[2] flex items-center justify-between gap-2 bg-gradient-to-t from-[#0D0E12]/20 to-transparent p-3 pt-10 sm:p-4 sm:pt-12"><button type="button" aria-label="Previous photo" onClick={() => changePhoto(-1)} className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/70 bg-white/80 text-[#0D0E12] backdrop-blur transition-colors hover:bg-white"><ArrowLeft size={15} /></button><div role="group" aria-label="Vehicle photo angles" className="flex min-w-0 flex-wrap justify-center gap-1.5">{vehicle.images.map((photo, index) => <button key={photo.label} type="button" aria-label={`Show ${photoLabel(photo.label)}`} aria-pressed={activePhoto === index} onClick={() => setActivePhoto(index)} className={`relative flex min-h-8 items-center gap-1.5 rounded-full border px-2.5 py-1.5 font-accent text-[7px] font-bold tracking-[0.09em] transition-colors sm:px-3 ${activePhoto === index ? "border-[#0D0E12] bg-[#0D0E12] text-white" : "border-white/80 bg-white/80 text-[#39404B] hover:border-[#FF4D00]"}`}>{activePhoto === index && <i className="h-1.5 w-1.5 rounded-full bg-[#FF4D00]" />}{photoLabel(photo.label)}</button>)}</div><button type="button" aria-label="Next photo" onClick={() => changePhoto(1)} className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/70 bg-white/80 text-[#0D0E12] backdrop-blur transition-colors hover:bg-white"><ArrowRight size={15} /></button></div>}
            </div>

            <div className="mt-3 flex items-center justify-between gap-3 px-1"><p className="font-accent text-[7px] font-semibold tracking-[0.17em] text-[#6F7580] sm:text-[8px]">MYRIDE / VERIFIED FLEET</p><p className="flex items-center gap-1.5 font-mono text-[7px] tabular-nums text-[#6F7580] sm:text-[8px]"><MapPin size={11} className="shrink-0 text-[#FF4D00]" />{city} · {vehicle.cities.filter((item) => item !== city).join(" · ")}</p></div>
          </div>

          <div className="flex min-h-0 min-w-0 flex-col lg:col-span-6 lg:h-full lg:overflow-hidden">
            <div className="min-h-0 flex-1 px-4 pb-5 pt-5 sm:px-6 sm:pb-6 sm:pt-6 lg:overflow-y-auto lg:px-7 lg:pb-5 lg:pt-7">
              <header className="flex items-start justify-between gap-4 pr-1">
                <div className="min-w-0"><p className="font-accent text-[8px] font-bold tracking-[0.2em] text-[#FF4D00]">{vehicle.category} <span className="px-1 text-[#9AA0AA]">/</span> {vehicle.year}</p><h2 id="vehicle-detail-title" className="mt-2 font-display text-[clamp(1.45rem,2.2vw,2.1rem)] font-bold leading-[1.03] tracking-[-0.055em]">{vehicle.name}</h2><p className="mt-1.5 font-sans text-[11px] text-[#646873] sm:text-xs">{vehicle.tagline}</p></div>
                <button type="button" aria-label="Close vehicle details" onClick={onClose} className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-black/[0.08] bg-[#F7F8FA] text-[#0D0E12] transition-colors hover:border-[#FF4D00]/50 hover:text-[#FF4D00]"><X size={16} /></button>
              </header>

              <div className="mt-5 grid grid-cols-2 gap-1.5 rounded-2xl bg-[#F0F2F5] p-1.5">{(["Self-Drive", "With Chauffeur"] as const).map((mode) => <button key={mode} type="button" aria-pressed={serviceMode === mode} onClick={() => setServiceMode(mode)} className={`relative h-10 rounded-xl font-accent text-[8px] font-bold tracking-[0.09em] sm:text-[9px] ${serviceMode === mode ? "text-white" : "text-[#646873] transition-colors hover:text-[#0D0E12]"}`}>{serviceMode === mode && <motion.span layoutId="vehicle-service-mode" className="absolute inset-0 rounded-xl bg-[#0D0E12]" transition={{ type: "spring", stiffness: 380, damping: 30 }} />}<span className="relative inline-flex items-center gap-1.5">{serviceMode === mode && <i className="h-1.5 w-1.5 rounded-full bg-[#FF4D00]" />}{mode.toUpperCase()}</span></button>)}</div>

              <div className="mt-3 flex flex-col gap-3 rounded-2xl border border-black/[0.06] bg-[#F7F8FA] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
                <div className="min-w-0"><p className="font-accent text-[8px] font-bold tracking-[0.16em] text-[#656C78]">DAILY RENTAL RATE</p><span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 font-accent text-[7px] font-bold tracking-[0.08em] text-[#444B56]"><i className="h-1.5 w-1.5 rounded-full bg-[#FF4D00]" />{serviceMode === "With Chauffeur" ? "CHAUFFEUR INCLUDED" : "SELF-DRIVE"}</span></div>
                <p aria-live="polite" className="whitespace-nowrap font-mono text-[21px] font-bold tabular-nums tracking-[-0.055em] text-[#0D0E12] sm:text-2xl">PKR {formatPKR(dailyRate)}<span className="ml-1 font-sans text-[9px] font-medium tracking-normal text-[#656C78]">/ day</span></p>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2 sm:gap-2.5">{specItems.map(({ label, value, icon: Icon }) => <div key={label} className="group min-w-0 rounded-xl border border-black/[0.06] bg-white p-3 transition-colors hover:border-[#FF4D00]/40 sm:p-3.5"><div className="flex items-center gap-2"><Icon size={14} className="shrink-0 text-[#FF4D00]" /><p className="truncate font-accent text-[7px] font-bold tracking-[0.12em] text-[#858B95]">{label}</p></div><p className="mt-2 font-sans text-[9px] font-semibold leading-snug text-[#303642] sm:text-[10px]">{value}</p></div>)}</div>

              <div className="mt-4"><p className="mb-2 font-accent text-[7px] font-bold tracking-[0.16em] text-[#858B95]">INCLUDED WITH EVERY MYRIDE</p><div className="flex flex-wrap gap-1.5">{["24/7 Roadside Assistance", "Sanitized Interior", "Doorstep Delivery"].map((item) => <span key={item} className="inline-flex items-center gap-1 rounded-full border border-black/[0.05] bg-[#F7F8FA] px-2.5 py-1.5 font-accent text-[7px] font-semibold text-[#535966]"><Check size={10} className="text-[#FF4D00]" />{item}</span>)}</div></div>
            </div>

            <div className="sticky bottom-0 z-10 border-t border-black/[0.06] bg-white/95 px-4 py-3.5 backdrop-blur-xl sm:px-6 sm:py-4 lg:px-7">
              <Magnetic strength={0.08}><a href={bookingUrl} target="_blank" rel="noopener noreferrer" data-cursor="reserve" data-cursor-text="BOOK" className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#FF4D00] px-4 py-4 font-accent text-[9px] font-bold tracking-[0.14em] text-white shadow-lg shadow-[#FF4D00]/25 transition-colors hover:bg-[#E04300]"><MessageCircle size={15} />BOOK ON WHATSAPP<ArrowRight size={14} /></a></Magnetic>
              <p className="mt-2 text-center font-sans text-[8px] text-[#858994]">Daily rate shown · final availability confirmed by concierge</p>
            </div>
          </div>
        </motion.section>
      </motion.div>
    </AnimatePresence>,
    document.body,
  );
}
