"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, MessageCircle, Phone, X } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { buildWhatsAppMessageUrl } from "@/config/booking";

const links = [
  ["Home", "#top"],
  ["Fleet", "#fleet"],
  ["Self-Drive", "#self-drive"],
  ["Chauffeur", "#chauffeur"],
  ["About Us", "#about"],
  ["Location", "#locations"],
  ["Contact", "#contact"],
] as const;

const drawerLinks = [
  ["Home", "#top"],
  ["Fleet", "#fleet"],
  ["Self-Drive", "#self-drive"],
  ["Chauffeur", "#chauffeur"],
  ["About Us", "#about"],
  ["Location", "#locations"],
  ["Contact", "#contact"],
] as const;

const whatsappHref = buildWhatsAppMessageUrl("Hello MyRide.pk, I would like to enquire about a car rental.");

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header id="top" className="sticky top-0 z-[80] h-[72px] scroll-mt-0 border-b border-[#0D0E12]/[0.07] bg-[#F3F5F8]/90 backdrop-blur-xl sm:h-[80px]">
        <div className="relative mx-auto flex h-full max-w-[1600px] items-center justify-between gap-4 px-5 sm:px-8 xl:px-12">
          <div className="flex min-w-[44px] flex-1 items-center">
            <button type="button" aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)} className="group flex h-10 w-10 flex-col items-center justify-center gap-[5px] rounded-full transition-colors hover:bg-black/[0.04]">
              <motion.span animate={menuOpen ? { y: 6.5, rotate: 45 } : { y: 0, rotate: 0 }} className="h-[1.5px] w-[21px] bg-[#0D0E12]" />
              <motion.span animate={menuOpen ? { opacity: 0, scaleX: 0.5 } : { opacity: 1, scaleX: 1 }} className="h-[1.5px] w-[21px] origin-left -translate-x-[3px] scale-x-[0.71] bg-[#0D0E12] transition-transform group-hover:translate-x-0 group-hover:scale-x-100" />
              <motion.span animate={menuOpen ? { y: -6.5, rotate: -45 } : { y: 0, rotate: 0 }} className="h-[1.5px] w-[21px] bg-[#0D0E12]" />
            </button>
          </div>

          <Link href="#home" aria-label="MyRide.pk home" className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <BrandLogo size="md" />
          </Link>

          <div className="flex flex-1 items-center justify-end gap-4">
            <nav aria-label="Primary" className="hidden items-center gap-2 xl:flex 2xl:gap-3">
              {links.map(([label, href]) => (
                <Link key={label} href={href} className="group relative whitespace-nowrap py-2 font-accent text-[11px] font-semibold text-[#4B5160] transition-colors hover:text-[#0D0E12] 2xl:text-[15px]">
                  {label}<span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-[#FF4D00] transition-transform duration-300 group-hover:scale-x-100" />
                </Link>
              ))}
            </nav>
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" data-cursor="reserve" data-cursor-text="CHAT" className="flex h-9 items-center gap-2 rounded-full bg-[#0D0E12] px-3.5 font-accent text-[8px] font-bold tracking-[0.09em] text-white transition-colors hover:bg-[#FF4D00] hover:text-[#0D0E12] sm:px-4 sm:text-[9px]">
              <MessageCircle size={14} className="text-[#FF4D00]" /> <span className="hidden sm:inline">QUICK CHAT</span><span className="sm:hidden">CHAT</span>
            </a>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.button aria-label="Close navigation" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setMenuOpen(false)} className="fixed inset-0 z-[89] cursor-default bg-[#0D0E12]/35 backdrop-blur-sm" />
            <motion.aside initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }} transition={{ duration: 0.48, ease: [0.76, 0, 0.24, 1] }} className="fixed inset-y-0 left-0 z-[90] flex w-full max-w-[510px] flex-col bg-[#0D0E12] px-7 pb-7 pt-6 text-white shadow-[25px_0_80px_rgba(13,14,18,.2)] sm:px-12 sm:pt-8">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <BrandLogo size="sm" variant="dark" showTagline />
                <button type="button" aria-label="Close navigation menu" onClick={() => setMenuOpen(false)} className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-[#FF4D00] hover:text-[#FF4D00]"><X size={17} /></button>
              </div>
              <p className="mt-8 font-accent text-[9px] font-bold tracking-[0.24em] text-[#FF4D00]">MYRIDE.PK · GO EVERYWHERE</p>
              <nav aria-label="All services" className="mt-3 flex flex-1 flex-col justify-center">
                {drawerLinks.map(([label, href], index) => (
                  <motion.div key={label} initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.08 + index * 0.045 }} className="border-b border-white/[0.09]">
                    <Link href={href} onClick={() => setMenuOpen(false)} className="group flex items-center justify-between py-[11px] font-display text-[clamp(1.15rem,3.5vw,1.55rem)] font-semibold tracking-[-0.04em] text-white/90 transition-colors hover:text-white">
                      {label}<ArrowUpRight size={16} className="text-[#FF4D00] opacity-0 transition-[transform,opacity] group-hover:translate-x-1 group-hover:opacity-100" />
                    </Link>
                  </motion.div>
                ))}
              </nav>
              <div className="flex flex-wrap items-end justify-between gap-5 pt-6">
                <div><p className="font-accent text-[8px] font-bold tracking-[0.18em] text-white/45">24/7 BOOKING &amp; ROADSIDE SUPPORT</p><a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-2 font-mono text-xs text-white"><Phone size={13} className="text-[#FF4D00]" /> WhatsApp MyRide Concierge</a></div>
                <p className="font-mono text-[8px] tracking-[0.1em] text-white/45">LAHORE · PAKISTAN</p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
