"use client";

import { useEffect, useRef, type ElementType } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type MaskedHeadingProps = {
  text: string;
  as?: ElementType;
  className?: string;
  start?: string;
};

export function MaskedHeading({
  text,
  as: Tag = "h2",
  className,
  start = "top 82%",
}: MaskedHeadingProps) {
  const heading = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = heading.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const words = node.querySelectorAll<HTMLElement>("[data-kinetic-word]");
    const context = gsap.context(() => {
      gsap.fromTo(
        words,
        { yPercent: 105 },
        {
          yPercent: 0,
          duration: 1.05,
          stagger: 0.075,
          ease: "power4.out",
          scrollTrigger: {
            trigger: node,
            start,
            once: true,
          },
        },
      );
    }, node);

    return () => context.revert();
  }, [start, text]);

  const words = text.split(/\s+/).filter(Boolean);

  return (
    <Tag ref={heading as never} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="inline-flex flex-wrap gap-x-[0.28em]">
        {words.map((word, index) => (
          <span key={`${word}-${index}`} className="inline-block overflow-hidden pb-[0.08em]">
            <span data-kinetic-word className="inline-block">
              {word}
            </span>
          </span>
        ))}
      </span>
    </Tag>
  );
}

type VelocityMarqueeProps = {
  text: string;
  className?: string;
  speed?: number;
  direction?: "left" | "right";
};

export function VelocityMarquee({
  text,
  className,
  speed = 32,
  direction = "left",
}: VelocityMarqueeProps) {
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = track.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const duration = Math.max(8, speed);
    let syncVelocity: (() => void) | undefined;
    const context = gsap.context(() => {
      const movesLeft = direction === "left";
      gsap.set(element, { xPercent: movesLeft ? 0 : -50 });
      const loop = gsap.to(element, {
        xPercent: movesLeft ? -50 : 0,
        duration,
        ease: "none",
        repeat: -1,
        paused: true,
      });
      const marqueeTrigger = ScrollTrigger.create({
        trigger: element,
        start: "top bottom",
        end: "bottom top",
        onEnter: () => loop.play(),
        onEnterBack: () => loop.play(),
        onLeave: () => loop.pause(),
        onLeaveBack: () => loop.pause(),
      });
      if (ScrollTrigger.isInViewport(element)) loop.play();

      syncVelocity = () => {
        if (loop.paused()) return;
        const velocity = marqueeTrigger.getVelocity();
        const scrollBoost = gsap.utils.clamp(0.75, 2.5, 1 + Math.abs(velocity) / 2200);
        const againstScroll = movesLeft ? velocity < -24 : velocity > 24;
        loop.timeScale(scrollBoost).reversed(againstScroll);
      };

      gsap.ticker.add(syncVelocity);
    }, element);

    return () => {
      if (syncVelocity) gsap.ticker.remove(syncVelocity);
      context.revert();
    };
  }, [direction, speed]);

  const repeat = (key: string) => (
    <span key={key} className="flex shrink-0 items-center gap-8 px-4" aria-hidden="true">
      <span>{text}</span>
      <span className="font-serif text-[0.72em] italic font-normal text-[#FF4D00]">✳</span>
    </span>
  );

  return (
    <div className={`overflow-hidden ${className ?? ""}`} role="img" aria-label={text}>
      <div ref={track} className="flex w-max font-display font-bold uppercase tracking-[0.08em] will-change-transform">
        {repeat("first")}
        {repeat("second")}
      </div>
    </div>
  );
}
