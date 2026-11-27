"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    if (motionPreference.matches) return;

    const lenis = new Lenis({
      lerp: 0.085,
      duration: 1.35,
      smoothWheel: true,
    });

    const onScroll = () => ScrollTrigger.update();
    const onTick = (time: number) => lenis.raf(time * 1000);
    const onAnchorClick = (event: MouseEvent) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor) return;

      const hash = anchor.getAttribute("href");
      if (!hash || hash === "#") return;
      const id = decodeURIComponent(hash.slice(1));
      const destination = document.getElementById(id);
      if (!destination) return;

      event.preventDefault();
      window.history.pushState(null, "", hash);
      lenis.scrollTo(destination, { offset: -80, duration: 1.35 });
    };

    lenis.on("scroll", onScroll);
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);
    document.addEventListener("click", onAnchorClick, true);

    return () => {
      lenis.off("scroll", onScroll);
      gsap.ticker.remove(onTick);
      document.removeEventListener("click", onAnchorClick, true);
      lenis.destroy();
    };
  }, []);

  return children;
}
