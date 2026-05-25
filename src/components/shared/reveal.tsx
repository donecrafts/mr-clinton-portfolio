"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { fadeInUp, defaultTransition } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface RevealProps extends HTMLMotionProps<"div"> {
  delay?: number;
  className?: string;
  children: React.ReactNode;
}

export function Reveal({ delay = 0, className, children, ...props }: RevealProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      transition={{ ...defaultTransition, delay }}
      variants={fadeInUp}
      className={cn(className)}
      {...props}
    >
      {children}
    </motion.div>
  );
}
