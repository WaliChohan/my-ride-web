"use client";

import { useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";

type CursorMode = "default" | "fleet" | "reserve" | "switch" | "drag" | "interactive";

const spring = { stiffness: 260, damping: 26, mass: 0.5 };

export function CustomCursor() {
  const reducedMotion = useReducedMotion();
  const pointerX = useMotionValue(-100);
  const pointerY = useMotionValue(-100);
  const ringX = useSpring(pointerX, spring);
  const ringY = useSpring(pointerY, spring);
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");
  const [label, setLabel] = useState("");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const syncAvailability = () => {
      const available = finePointer.matches && !motionPreference.matches && !reducedMotion;
      setEnabled(available);
      if (!available) {
        document.body.classList.remove("custom-cursor-enabled");
        setVisible(false);
        setMode("default");
        setLabel("");
      }
    };
    syncAvailability();
    finePointer.addEventListener("change", syncAvailability);
    motionPreference.addEventListener("change", syncAvailability);
    return () => {
      finePointer.removeEventListener("change", syncAvailability);
      motionPreference.removeEventListener("change", syncAvailability);
      document.body.classList.remove("custom-cursor-enabled");
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (!enabled) return;

    const revealAt = (event: MouseEvent) => {
      pointerX.set(event.clientX);
      pointerY.set(event.clientY);
      document.body.classList.add("custom-cursor-enabled");
      setVisible(true);
    };

    const onOver = (event: MouseEvent) => {
      const target = event.type === "mouseout" ? event.relatedTarget : event.target;
      if (!(target instanceof Element)) {
        setMode("default");
        setLabel("");
        return;
      }
      const context = target.closest<HTMLElement>("[data-cursor]");
      const cursorMode = context?.dataset.cursor;
      const text = context?.dataset.cursorText;

      if (cursorMode === "fleet" || cursorMode === "reserve" || cursorMode === "switch" || cursorMode === "drag") {
        setMode(cursorMode);
        setLabel(text || (cursorMode === "fleet" ? "INSPECT" : cursorMode === "reserve" ? "RESERVE" : cursorMode === "switch" ? "SWITCH" : "DRAG"));
        return;
      }

      if (context?.dataset.cursor === "magnetic" || target.closest("a, button")) {
        setMode("interactive");
        setLabel("");
        return;
      }

      setMode("default");
      setLabel("");
    };

    const onLeave = () => {
      document.body.classList.remove("custom-cursor-enabled");
      setVisible(false);
      setMode("default");
      setLabel("");
    };

    window.addEventListener("mousemove", revealAt, { passive: true });
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseout", onOver);
    window.addEventListener("mouseleave", onLeave);
    window.addEventListener("mouseenter", revealAt);

    return () => {
      document.body.classList.remove("custom-cursor-enabled");
      window.removeEventListener("mousemove", revealAt);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOver);
      window.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("mouseenter", revealAt);
    };
  }, [enabled, pointerX, pointerY]);

  if (!enabled) return null;

  const fleet = mode === "fleet";
  const reserve = mode === "reserve";
  const switchMode = mode === "switch";
  const drag = mode === "drag";
  const labeled = fleet || reserve || switchMode || drag;

  return (
    <div
      aria-hidden="true"
      className={`custom-cursor-layer pointer-events-none fixed inset-0 z-[200] overflow-hidden ${visible ? "is-visible" : ""}`}
    >
      <motion.span
        className="custom-cursor-dot absolute left-0 top-0 h-[6px] w-[6px] rounded-full bg-[#FF4D00]"
        style={{ x: pointerX, y: pointerY, marginLeft: -3, marginTop: -3 }}
      />
      <motion.span
        className={`custom-cursor-ring absolute left-0 top-0 flex items-center justify-center rounded-full border font-accent text-[9px] font-bold uppercase tracking-[0.12em] transition-colors duration-300 ${
          fleet
            ? "border-[#FF4D00]/70 bg-white/90 text-[#0D0E12] backdrop-blur-md"
            : reserve
              ? "border-[#FF4D00] bg-[#FF4D00] text-[#0D0E12]"
              : drag
                ? "gap-1 border-[#0D0E12] bg-[#0D0E12] text-white"
                : switchMode
                  ? "border-[#FF4D00]/70 bg-white/90 text-[#0D0E12] backdrop-blur-md"
                  : "border-white/80 text-white mix-blend-difference"
        } ${
          mode === "interactive" ? "border-[#FF4D00]/80 shadow-[0_0_22px_rgba(255,77,0,0.2)] mix-blend-difference" : ""
        }`}
        style={{
          x: ringX,
          y: ringY,
          width: labeled ? (drag ? 92 : fleet ? 88 : 84) : mode === "interactive" ? 46 : 38,
          height: labeled ? (drag ? 38 : fleet ? 44 : 84) : mode === "interactive" ? 46 : 38,
          marginLeft: labeled ? (drag ? -46 : fleet ? -44 : -42) : mode === "interactive" ? -23 : -19,
          marginTop: labeled ? (drag ? -19 : fleet ? -22 : -42) : mode === "interactive" ? -23 : -19,
          borderRadius: reserve ? "999px" : drag ? "999px" : fleet ? "999px" : "50%",
        }}
      >
        {drag && <span className="text-[13px] leading-none">‹</span>}
        {labeled && <span>{label}</span>}
        {drag && <span className="text-[13px] leading-none">›</span>}
      </motion.span>
    </div>
  );
}
