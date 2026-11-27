"use client";

import { useRef, type MouseEvent as ReactMouseEvent, type ReactNode } from "react";
import { motion, useReducedMotion, useSpring, useTransform } from "motion/react";

type MagneticProps = {
  children: ReactNode;
  strength?: number;
  className?: string;
};

const spring = { stiffness: 200, damping: 18, mass: 0.2 };

export function Magnetic({ children, strength = 0.35, className }: MagneticProps) {
  const container = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const pointerX = useSpring(0, spring);
  const pointerY = useSpring(0, spring);
  const x = useTransform(pointerX, (value) => value * strength);
  const y = useTransform(pointerY, (value) => value * strength);

  const onMove = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !container.current) return;
    const bounds = container.current.getBoundingClientRect();
    pointerX.set(event.clientX - bounds.left - bounds.width / 2);
    pointerY.set(event.clientY - bounds.top - bounds.height / 2);
  };

  const reset = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <div
      ref={container}
      className={className}
      onMouseMove={onMove}
      onMouseLeave={reset}
    >
      <motion.div style={{ x, y }} className="will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}
