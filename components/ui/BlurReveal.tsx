"use client";

import { motion, useReducedMotion } from "framer-motion";

export default function BlurReveal({
  text,
  className,
  delay = 0,
  duration = 0.6,
}: {
  text: string;
  className?: string;
  delay?: number;
  duration?: number;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.p
      className={className}
      initial={
        reduceMotion ? { opacity: 0 } : { opacity: 0, filter: "blur(10px)" }
      }
      animate={
        reduceMotion ? { opacity: 1 } : { opacity: 1, filter: "blur(0px)" }
      }
      transition={{ duration, delay, ease: "easeInOut" }}
    >
      {text}
    </motion.p>
  );
}
