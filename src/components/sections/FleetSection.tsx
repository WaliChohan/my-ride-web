"use client";

import Image from "next/image";
import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowDownWideNarrow, ArrowRight, ArrowUpRight, Armchair, BadgeCheck, BriefcaseBusiness, CarFront, ChevronDown, Clock3, Fuel, MapPin, Search, ShieldCheck, Snowflake, Truck, Users, Wrench } from "lucide-react";
import { buildWhatsAppBookingUrl } from "@/config/booking";
import { fleetVehicles, type FleetFilter, type FleetVehicle } from "@/data/fleetData";
import { VehicleDetailsModal } from "@/components/ui/VehicleDetailsModal";

const filters: FleetFilter[] = ["All Vehicles", "Sedan", "SUV", "Luxury", "With Chauffeur", "Cargo & Utility"];
const cities = ["Lahore"] as const;
type SortMode = "Recommended" | "Price: Low to High" | "Price: High to Low" | "Seating Capacity";

const assurance = [
  { icon: Clock3, title: "24/7 Dispatch", secondary: "Instant Delivery", note: "Across Lahore" },
  { icon: BriefcaseBusiness, title: "Self or Driver", secondary: "Flexible Rental", note: "Verified Chauffeurs" },
  { icon: ShieldCheck, title: "100% Insured", secondary: "Zero Hidden Fees", note: "Comprehensive Cover" },
  { icon: Wrench, title: "2023–2026 Models", secondary: "Sanitized & Inspected", note: "Showroom Condition" },
  { icon: MapPin, title: "Lahore Delivery", secondary: "Doorstep & Airport", note: "Dispatch around the clock" },
];

function money(amount: number) {
  return new Intl.NumberFormat("en-PK", { maximumFractionDigits: 0 }).format(amount);
}

function VehicleArtwork({ vehicle, compact = false }: { vehicle: FleetVehicle; compact?: boolean }) {
  const [failed, setFailed] = useState(false);
  const image = vehicle.images[0]?.url;

  if (!image || failed) {
    const VehicleIcon = vehicle.filterTags.includes("Cargo & Utility") ? Truck : CarFront;
    return (
      <div className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_50%_65%,#fff_0%,#e6ecf4_65%,#d7dfeb_100%)]">
        <span className="absolute inset-0 opacity-35 [background-image:linear-gradient(135deg,transparent_48%,rgba(13,14,18,.07)_49%,transparent_50%),linear-gradient(45deg,transparent_48%,rgba(13,14,18,.05)_49%,transparent_50%)] [background-size:82px_82px]" />
        <span className="absolute bottom-[17%] left-[12%] right-[12%] h-4 rounded-[50%] bg-[#0D0E12]/10 blur-md" />
        <VehicleIcon aria-hidden="true" strokeWidth={0.8} className={`relative text-[#0D0E12]/35 ${compact ? "h-16 w-16" : "h-24 w-24"}`} />
        <span className="relative mt-3 font-accent text-[8px] font-semibold tracking-[0.18em] text-[#0D0E12]/50">MYRIDE / {vehicle.category}</span>
      </div>
    );
  }

  return <Image src={image} alt={`${vehicle.name} in the MyRide studio fleet`} fill sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 33vw" loading="lazy" className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]" onError={() => setFailed(true)} />;
}

function VehicleCard({ vehicle, city, onDetails }: { vehicle: FleetVehicle; city: string; onDetails: (vehicle: FleetVehicle) => void }) {
  const bookUrl = buildWhatsAppBookingUrl({ carName: vehicle.name, category: vehicle.category, city, serviceMode: "Self-Drive", ratePerDay: vehicle.dailyRate });

  return (
    <motion.article layout initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} exit={{ opacity: 0, y: 12 }} transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }} whileHover={{ y: -4 }} data-cursor="fleet" className="group overflow-hidden rounded-[22px] border border-black/[0.055] bg-white shadow-[0_16px_40px_rgba(13,14,18,.055)]">
      <div className="relative h-[205px] overflow-hidden bg-[#e6ecf4] sm:h-[225px] xl:h-[245px]">
        <VehicleArtwork vehicle={vehicle} />
        <div className="absolute inset-x-0 top-0 flex items-start justify-between p-3.5"><span className="rounded-full border border-white/65 bg-white/90 px-2.5 py-1 font-mono text-[8px] font-medium tabular-nums text-[#404653] shadow-sm backdrop-blur">{vehicle.year} MODEL</span><span className="rounded-full bg-[#0D0E12]/85 px-2.5 py-1 font-accent text-[7px] font-bold tracking-[0.12em] text-white backdrop-blur">SELF-DRIVE / CHAUFFEUR</span></div>
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0D0E12]/10 to-transparent" />
      </div>

      <div className="px-4 pb-3 pt-3.5 sm:px-5">
        <div className="flex min-h-6 items-center justify-between gap-2"><span className="rounded-full bg-[#FF4D00] px-2.5 py-1 font-accent text-[7px] font-bold tracking-[0.11em] text-white">{vehicle.category}</span><span className="inline-flex items-center gap-1.5 font-sans text-[9px] font-medium text-[#414856]"><i className="h-2 w-2 animate-pulse rounded-full bg-[#41B94B]" />Available now</span></div>
        <h3 className="mt-2 font-display text-[19px] font-bold leading-tight tracking-[-0.045em] text-[#0D0E12] sm:text-[21px]">{vehicle.name}</h3>
        <p className="mt-1 min-h-[16px] font-sans text-[10px] text-[#6E7480]">{vehicle.tagline}</p>
        <div className="mt-3 flex items-center gap-2.5 overflow-hidden whitespace-nowrap font-sans text-[9px] font-medium text-[#4B5361] sm:gap-3">
          <span className="inline-flex items-center gap-1.5"><Users size={14} className="shrink-0 text-[#0D0E12]" />{vehicle.seats} Seats</span><i className="h-4 w-px shrink-0 bg-black/15" /><span className="inline-flex items-center gap-1.5"><Wrench size={13} className="shrink-0 text-[#0D0E12]" />{vehicle.transmission}</span><i className="h-4 w-px shrink-0 bg-black/15" /><span className="inline-flex items-center gap-1.5"><Snowflake size={14} className="shrink-0 text-[#0D0E12]" />AC</span><i className="hidden h-4 w-px shrink-0 bg-black/15 sm:block" /><span className="hidden items-center gap-1.5 sm:inline-flex"><Fuel size={13} className="shrink-0 text-[#0D0E12]" />{vehicle.fuelType}</span>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 border-t border-black/[0.055] bg-[#FAFBFD] px-4 py-3 sm:px-5">
        <p className="whitespace-nowrap font-mono text-[12px] font-bold tabular-nums tracking-[-0.04em] text-[#0D0E12] sm:text-[14px]">PKR {money(vehicle.dailyRate)}<span className="ml-1 font-sans text-[9px] font-medium tracking-normal text-[#68707D]">/ day</span></p>
        <div className="flex items-center gap-1.5"><button type="button" onClick={() => onDetails(vehicle)} className="flex h-9 items-center gap-1 rounded-full border border-black/10 px-3 font-accent text-[7px] font-bold tracking-[0.08em] text-[#0D0E12] transition-colors hover:border-[#0D0E12] hover:bg-[#0D0E12] hover:text-white sm:px-3.5 sm:text-[8px]">DETAILS<ArrowUpRight size={12} /></button><a href={bookUrl} target="_blank" rel="noopener noreferrer" data-cursor="reserve" data-cursor-text="BOOK" className="flex h-9 items-center gap-1 rounded-full bg-[#FF4D00] px-3 font-accent text-[7px] font-bold tracking-[0.08em] text-white transition-colors hover:bg-[#E04300] sm:px-3.5 sm:text-[8px]">BOOK NOW<ArrowRight size={12} /></a></div>
      </div>
    </motion.article>
  );
}

export function FleetSection() {
  const [city, setCity] = useState<(typeof cities)[number]>("Lahore");
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState<FleetFilter>("All Vehicles");
  const [sort, setSort] = useState<SortMode>("Recommended");
  const [selectedVehicle, setSelectedVehicle] = useState<FleetVehicle | null>(null);
  const section = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  const visibleVehicles = useMemo(() => {
    const query = search.trim().toLowerCase();
    const filtered = fleetVehicles.filter((vehicle) => {
      const matchesCity = vehicle.cities.includes(city);
      const matchesFilter = activeFilter === "All Vehicles" || vehicle.filterTags.includes(activeFilter);
      const matchesQuery = !query || `${vehicle.name} ${vehicle.tagline} ${vehicle.category} ${vehicle.filterTags.join(" ")}`.toLowerCase().includes(query);
      return matchesCity && matchesFilter && matchesQuery;
    });

    if (sort === "Price: Low to High") filtered.sort((a, b) => a.dailyRate - b.dailyRate);
    if (sort === "Price: High to Low") filtered.sort((a, b) => b.dailyRate - a.dailyRate);
    if (sort === "Seating Capacity") filtered.sort((a, b) => b.seats - a.seats);
    return filtered;
  }, [activeFilter, city, search, sort]);

  const selectChauffeur = () => {
    setActiveFilter("With Chauffeur");
    section.current?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  };

  return (
    <section id="fleet" ref={section} aria-labelledby="fleet-title" className="relative isolate scroll-mt-20 overflow-hidden bg-[linear-gradient(135deg,#F4F6F9_0%,#E6ECF4_54%,#DCE3EE_100%)] px-5 pb-10 pt-14 text-[#0D0E12] sm:px-8 sm:pb-14 sm:pt-16 lg:px-10 lg:pt-[76px] xl:px-14">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <motion.div initial={false} whileInView={reduceMotion ? undefined : { x: [0, 10, 0], y: [0, -10, 0] }} viewport={{ once: false, amount: 0.15 }} transition={{ duration: 42, ease: "easeInOut", repeat: Infinity }} className="absolute -inset-8 opacity-[0.22] [background-image:linear-gradient(135deg,transparent_49.8%,rgba(255,255,255,.8)_50%,transparent_50.2%)] [background-size:180px_180px]" />
        <motion.div initial={false} whileInView={reduceMotion ? undefined : { x: ["-12%", "8%", "-12%"], y: ["-4%", "10%", "-4%"] }} viewport={{ once: false, amount: 0.15 }} transition={{ duration: 28, ease: "easeInOut", repeat: Infinity }} className="absolute -left-[15%] -top-[22%] h-[56vw] w-[56vw] rounded-full bg-[radial-gradient(circle,rgba(255,77,0,.075),transparent_67%)] blur-3xl" />
        <motion.div initial={false} whileInView={reduceMotion ? undefined : { x: ["5%", "-8%", "5%"], y: ["0%", "8%", "0%"] }} viewport={{ once: false, amount: 0.15 }} transition={{ duration: 34, ease: "easeInOut", repeat: Infinity }} className="absolute -bottom-[28%] -right-[15%] h-[58vw] w-[58vw] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,.75),transparent_66%)] blur-3xl" />
      </div>

      <div className="mx-auto max-w-[1540px]">
        <header className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="inline-flex rounded-full bg-[#0D0E12] px-4 py-1.5 font-accent text-[9px] font-bold tracking-[0.17em] text-white">THE MYRIDE FLEET</span>
            <motion.h2 id="fleet-title" initial={reduceMotion ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }} className="mt-3 font-display text-[clamp(2.1rem,5.25vw,4.75rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.065em]">FIND <span className="text-[#FF4D00]">YOUR RIDE.</span></motion.h2>
            <p className="mt-3 font-sans text-sm text-[#465061] sm:text-base">The right car for every journey in Lahore.</p>
          </div>

          <div className="flex flex-wrap items-center gap-3 lg:pb-1">
            <label className="flex h-11 min-w-[194px] items-center gap-2.5 rounded-full border border-white/75 bg-white/80 px-4 shadow-[0_8px_22px_rgba(13,14,18,.045)] backdrop-blur-xl"><MapPin size={16} className="shrink-0 text-[#FF4D00]" /><select aria-label="Select pickup city" value={city} onChange={(event) => setCity(event.target.value as (typeof cities)[number])} className="w-full appearance-none bg-transparent font-sans text-[11px] font-semibold text-[#29303B] outline-none">{cities.map((item) => <option key={item} value={item}>{item}, Pakistan</option>)}</select><ChevronDown size={14} className="shrink-0 text-[#0D0E12]" /></label>
            <span className="hidden h-8 w-px bg-[#0D0E12]/20 sm:block" />
            <span className="inline-flex items-center gap-2 font-sans text-[10px] font-semibold text-[#29303B]"><i className="relative h-2.5 w-2.5 rounded-full bg-[#45B94D] after:absolute after:-inset-1 after:animate-ping after:rounded-full after:bg-[#45B94D]/30" />24/7 availability</span>
          </div>
        </header>

        <div className="mt-7 grid gap-3 xl:grid-cols-[minmax(260px,1fr)_auto_auto] xl:items-center">
          <label className="flex h-[48px] items-center gap-3 rounded-full border border-white/80 bg-white/85 px-5 shadow-[0_8px_24px_rgba(13,14,18,.045)] backdrop-blur-xl"><Search size={19} className="shrink-0 text-[#29303B]" /><input aria-label="Search fleet" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search by car name or category" className="w-full bg-transparent font-sans text-[12px] text-[#0D0E12] outline-none placeholder:text-[#626B7A] sm:text-[13px]" />{search && <button type="button" aria-label="Clear search" onClick={() => setSearch("")} className="font-accent text-[8px] font-bold text-[#FF4D00]">CLEAR</button>}</label>

          <div role="group" aria-label="Filter vehicles by category" className="flex max-w-full gap-1 overflow-x-auto rounded-full border border-white/80 bg-white/75 p-1.5 shadow-[0_8px_24px_rgba(13,14,18,.04)] backdrop-blur-xl [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">{filters.map((filter) => <button key={filter} type="button" aria-pressed={activeFilter === filter} onClick={() => setActiveFilter(filter)} className={`relative isolate shrink-0 rounded-full px-3.5 py-2.5 font-sans text-[10px] font-semibold transition-colors sm:px-4 ${activeFilter === filter ? "text-white" : "text-[#3F4653] hover:text-[#0D0E12]"}`}>{activeFilter === filter && <motion.span layoutId="fleet-filter-pill" className="absolute inset-0 -z-10 rounded-full border-b-[3px] border-[#FF4D00] bg-[#0D0E12]" transition={{ type: "spring", stiffness: 420, damping: 32 }} />}{filter}</button>)}</div>

          <label className="flex h-[48px] items-center gap-2.5 rounded-full border border-white/80 bg-white/85 px-4 shadow-[0_8px_24px_rgba(13,14,18,.04)] backdrop-blur-xl"><ArrowDownWideNarrow size={15} className="text-[#FF4D00]" /><select aria-label="Sort fleet" value={sort} onChange={(event) => setSort(event.target.value as SortMode)} className="appearance-none bg-transparent font-sans text-[10px] font-semibold text-[#29303B] outline-none"><option>Recommended</option><option>Price: Low to High</option><option>Price: High to Low</option><option>Seating Capacity</option></select><ChevronDown size={13} className="text-[#0D0E12]" /></label>
        </div>

        <div className="mt-5 grid overflow-hidden rounded-2xl border border-black/[0.06] bg-white/90 shadow-[0_14px_36px_rgba(13,14,18,.05)] backdrop-blur-xl sm:grid-cols-2 lg:grid-cols-5">
          {assurance.map(({ icon: Icon, title, secondary, note }, index) => <div key={title} className={`flex min-w-0 items-center gap-3 px-4 py-3.5 sm:px-5 lg:py-4 ${index > 0 ? "border-t border-black/[0.07] sm:border-t-0 sm:border-l" : ""} ${index === 2 ? "sm:border-l-0 lg:border-l" : ""}`}><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FF4D00]/[0.08] text-[#FF4D00]"><Icon size={17} /></span><div className="min-w-0"><p className="font-display text-[11px] font-bold leading-tight tracking-[-0.02em] text-[#0D0E12]">{title}</p><p className="mt-0.5 font-sans text-[9px] font-semibold text-[#4E5664]">{secondary}</p><p className="mt-0.5 truncate font-sans text-[8px] text-[#858B96]">{note}</p></div></div>)}
        </div>

        <div className="mt-5 flex items-center justify-between gap-3"><p aria-live="polite" className="font-accent text-[8px] font-semibold tracking-[0.15em] text-[#777E8B]">{String(visibleVehicles.length).padStart(2, "0")} VEHICLES / {city.toUpperCase()} FLEET</p><p className="hidden font-mono text-[8px] tabular-nums tracking-[0.12em] text-[#858B96] sm:block">HAND-SELECTED · ROAD-READY · MYRIDE.PK</p></div>

        <motion.div layout className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 xl:gap-4">
          <AnimatePresence mode="popLayout" initial={false}>
            {visibleVehicles.map((vehicle) => <VehicleCard key={vehicle.id} vehicle={vehicle} city={city} onDetails={setSelectedVehicle} />)}
          </AnimatePresence>
        </motion.div>

        {visibleVehicles.length === 0 && <div className="mt-3 rounded-3xl border border-black/[0.06] bg-white/70 px-6 py-16 text-center"><p className="font-display text-2xl font-bold tracking-[-0.04em]">No matching vehicles yet.</p><p className="mt-2 font-sans text-sm text-[#646873]">Try another search or clear your filters.</p><button type="button" onClick={() => { setSearch(""); setActiveFilter("All Vehicles"); }} className="mt-5 rounded-full bg-[#0D0E12] px-5 py-2.5 font-accent text-[9px] font-bold tracking-[0.12em] text-white">SHOW ALL VEHICLES</button></div>}

        <motion.button type="button" onClick={selectChauffeur} whileHover={reduceMotion ? undefined : { y: -2 }} className="group relative mt-8 flex min-h-[126px] w-full items-center overflow-hidden rounded-[24px] bg-[#0D0E12] px-5 py-5 text-left text-white shadow-[0_18px_44px_rgba(13,14,18,.15)] sm:px-8 lg:min-h-[150px] lg:px-12">
          <div aria-hidden="true" className="absolute inset-0 opacity-50 [background-image:linear-gradient(135deg,transparent_49.7%,rgba(255,255,255,.09)_49.9%,transparent_50.2%),linear-gradient(45deg,transparent_49.7%,rgba(255,255,255,.07)_49.9%,transparent_50.2%)] [background-size:120px_120px]" />
          <span className="relative mr-4 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#FF4D00]/35 bg-[#FF4D00]/[0.08] text-[#FF4D00] sm:mr-6 sm:h-[72px] sm:w-[72px]"><Armchair size={30} strokeWidth={1.4} className="transition-transform duration-500 group-hover:-rotate-6" /></span>
          <span className="relative min-w-0"><span className="block font-display text-[clamp(1.25rem,4vw,2.7rem)] font-extrabold uppercase leading-[0.98] tracking-[-0.06em]"><i className="not-italic text-[#FF4D00]">NEED A</i> DRIVER?</span><span className="mt-1 flex items-center gap-2 font-sans text-[11px] font-medium text-[#D5DCEA] sm:text-base">Explore chauffeur-driven rides <ArrowRight size={18} className="shrink-0 text-[#FF4D00] transition-transform group-hover:translate-x-1.5" /></span></span>
          <span className="relative ml-auto hidden w-[38%] max-w-[430px] shrink-0 pl-5 sm:block"><svg viewBox="0 0 430 105" fill="none" className="h-[92px] w-full overflow-visible"><path d="M5 82C65 82 68 30 130 34c52 3 49 58 106 49 45-8 55-66 103-58 34 5 42 27 76 18" stroke="#424650" strokeWidth="1.5"/><motion.path d="M5 82C65 82 68 30 130 34c52 3 49 58 106 49 45-8 55-66 103-58 34 5 42 27 76 18" stroke="#FF4D00" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="5 9" animate={reduceMotion ? undefined : { strokeDashoffset: [110, 0] }} transition={{ duration: 5, ease: "linear", repeat: Infinity }} /><motion.circle cx="385" cy="43" r="8" fill="#FF4D00" animate={reduceMotion ? undefined : { scale: [1, 1.35, 1], opacity: [1, .7, 1] }} transition={{ duration: 1.8, repeat: Infinity }} /><circle cx="385" cy="43" r="17" stroke="#FF4D00" strokeOpacity=".35" /></svg></span>
          <span className="relative ml-3 hidden h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FF4D00] text-[#0D0E12] transition-transform group-hover:translate-x-1 sm:flex"><ArrowUpRight size={17} /></span>
        </motion.button>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 font-accent text-[7px] font-semibold tracking-[0.16em] text-[#7F8794]"><span className="inline-flex items-center gap-1.5"><BadgeCheck size={11} className="text-[#FF4D00]" />CURATED FLEET</span><span>·</span><span>PAKISTAN-WIDE DELIVERY</span><span>·</span><span>NO HIDDEN SURPRISES</span></div>
      </div>

      <AnimatePresence>{selectedVehicle && <VehicleDetailsModal key={selectedVehicle.id} vehicle={selectedVehicle} city={city} onClose={() => setSelectedVehicle(null)} />}</AnimatePresence>
    </section>
  );
}
