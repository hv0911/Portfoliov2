"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { fadeUp, viewportOnce } from "@/lib/animations";

interface SectionWrapperProps {
  id: string;
  className?: string;
  children: React.ReactNode;
  /** Adds the gradient divider line at the top */
  divider?: boolean;
}

export function SectionWrapper({
  id,
  className,
  children,
  divider = true,
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={cn("relative py-20 sm:py-28 lg:py-32", className)}
      aria-labelledby={`${id}-heading`}
    >
      {divider && (
        <div className="section-divider absolute top-0 left-0 right-0" />
      )}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={fadeUp}
      >
        {children}
      </motion.div>
    </section>
  );
}
