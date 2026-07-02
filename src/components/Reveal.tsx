import { useRef, type ReactNode, type ElementType } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

/**
 * Subtle scroll-in reveal: 10px rise + fade, calm easing, never springy.
 * Respects prefers-reduced-motion by dropping to a plain opacity fade.
 */
export default function Reveal({
  children,
  as = "div",
  delay = 0,
  className = "",
  y = 10,
}: {
  children: ReactNode;
  as?: ElementType;
  delay?: number;
  className?: string;
  y?: number;
}) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-8% 0px" });
  const reduce = useReducedMotion();
  const MotionTag = motion(as as ElementType);

  return (
    <MotionTag
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: reduce ? 0 : y }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, ease: [0.22, 0.61, 0.36, 1], delay }}
    >
      {children}
    </MotionTag>
  );
}
