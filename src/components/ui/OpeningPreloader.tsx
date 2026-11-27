"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { BrandLogo } from "@/components/ui/BrandLogo";

const SESSION_KEY = "myride-studio-intro-seen";
const COUNTER_DURATION_MS = 950;
const FAILSAFE_DURATION_MS = 1600;
const CURTAIN_EXIT_MS = 350;

export function OpeningPreloader() {
  const [isComplete, setIsComplete] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const topCurtain = useRef<HTMLDivElement>(null);
  const bottomCurtain = useRef<HTMLDivElement>(null);
  const ignitionLine = useRef<HTMLDivElement>(null);
  const identity = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const body = document.body;
    const html = document.documentElement;

    try {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || window.sessionStorage.getItem(SESSION_KEY)) {
        const frame = window.requestAnimationFrame(() => setIsComplete(true));
        return () => window.cancelAnimationFrame(frame);
      }
    } catch {
      // Storage can be unavailable in private browsing; the timed intro still works.
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        const frame = window.requestAnimationFrame(() => setIsComplete(true));
        return () => window.cancelAnimationFrame(frame);
      }
    }

    const previousBodyOverflow = body.style.overflow;
    const previousHtmlOverflow = html.style.overflow;
    body.style.overflow = "hidden";
    html.style.overflow = "hidden";

    const startedAt = Date.now();
    let disposed = false;
    let complete = false;
    let frame = 0;
    let exitContext: gsap.Context | undefined;

    const restoreScroll = () => {
      body.style.overflow = "";
      html.style.overflow = "";
    };

    const finish = () => {
      if (complete) return;
      complete = true;
      restoreScroll();
      try {
        window.sessionStorage.setItem(SESSION_KEY, "true");
      } catch {
        // The preloader still completes when storage is blocked.
      }
      setIsExiting(true);
      setIsComplete(true);
    };

    const beginExit = () => {
      if (disposed || complete) return;
      setIsExiting(true);
      restoreScroll();

      exitContext = gsap.context(() => {
        gsap.to(topCurtain.current, { yPercent: -100, duration: CURTAIN_EXIT_MS / 1000, ease: "power4.inOut" });
        gsap.to(bottomCurtain.current, { yPercent: 100, duration: CURTAIN_EXIT_MS / 1000, ease: "power4.inOut" });
        gsap.to(identity.current, { autoAlpha: 0, duration: 0.16, ease: "power2.in" });
        gsap.to(ignitionLine.current, { scaleX: 1, duration: 0.22, ease: "power3.out" });
      }, root);
    };

    const animateCounter = () => {
      if (disposed || complete) return;
      const elapsed = Date.now() - startedAt;
      const progress = Math.min(elapsed / COUNTER_DURATION_MS, 1);
      if (counter.current) counter.current.textContent = String(Math.round(progress * 100)).padStart(3, "0");
      if (progress >= 1) beginExit();
      else frame = window.requestAnimationFrame(animateCounter);
    };

    const failsafe = window.setTimeout(finish, FAILSAFE_DURATION_MS);
    frame = window.requestAnimationFrame(animateCounter);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frame);
      window.clearTimeout(failsafe);
      exitContext?.revert();
      body.style.overflow = previousBodyOverflow;
      html.style.overflow = previousHtmlOverflow;
    };
  }, []);

  if (isComplete) return null;

  return (
    <div ref={root} aria-hidden="true" className={`fixed inset-0 z-[100] overflow-hidden bg-[#F4F5F7] ${isExiting ? "pointer-events-none" : ""}`}>
      <div ref={topCurtain} className="absolute inset-x-0 top-0 h-1/2 bg-white" />
      <div ref={bottomCurtain} className="absolute inset-x-0 bottom-0 h-1/2 bg-[#F4F5F7]" />
      <div ref={ignitionLine} className="absolute left-1/2 top-1/2 z-[2] h-px w-full origin-center -translate-x-1/2 -translate-y-1/2 scale-x-0 bg-[#FF4D00] shadow-[0_0_18px_rgba(255,77,0,.32)]" />
      <div ref={identity} className="absolute left-1/2 top-1/2 z-[3] flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-7 whitespace-nowrap opacity-100">
        <BrandLogo size="lg" showTagline />
        <span className="font-mono tabular-nums text-[10px] tracking-[0.2em] text-[#646873]"><span ref={counter}>000</span><span className="ml-1 text-[#A1A1AA]">/ 100</span></span>
      </div>
      <span className="absolute bottom-8 left-1/2 z-[3] -translate-x-1/2 font-accent text-[8px] font-bold tracking-[0.24em] text-[#646873]">A BETTER WAY TO MOVE</span>
    </div>
  );
}
