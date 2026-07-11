"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown, MessageSquareText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/container";
import type { HeroContent } from "@/types";
import { fadeUp, staggerContainer } from "@/lib/animations";

interface HeroSectionProps {
  data: HeroContent;
}

export function HeroSection({ data }: HeroSectionProps) {
  const [currentRole, setCurrentRole] = useState(0);

  useEffect(() => {
    if (!data?.roles?.length) return;
    const interval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % data.roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [data?.roles]);

  const handleScroll = (href: string) => {
    const element = document.getElementById(href.replace("#", ""));
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-[100dvh] items-center justify-center overflow-hidden"
      aria-label="Introduction"
    >
      {/* Mesh gradient background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 mesh-gradient" />
        {/* Animated gradient orbs */}
        <motion.div
          className="absolute left-1/4 top-1/4 h-[500px] w-[500px] rounded-full bg-accent/[0.04] blur-[120px]"
          animate={{
            x: [0, 50, -30, 0],
            y: [0, -40, 30, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
        />
        <motion.div
          className="absolute right-1/4 bottom-1/3 h-[400px] w-[400px] rounded-full bg-purple-500/[0.03] blur-[100px]"
          animate={{
            x: [0, -40, 50, 0],
            y: [0, 30, -50, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear",
          }}
        />
        {/* Subtle grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: "64px 64px",
          }}
        />
      </div>

      <Container className="relative z-10">
        <motion.div
          className="mx-auto max-w-4xl text-center"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          {/* Eyebrow */}
          <motion.div variants={fadeUp} className="mb-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-border/50 bg-muted/50 px-4 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Available for AI Engineering roles
            </span>
          </motion.div>

          {/* Name */}
          <motion.div variants={fadeUp}>
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl bg-gradient-to-b from-foreground via-foreground to-foreground/70 bg-clip-text text-transparent pb-2">
              {data.headline}
            </h1>
          </motion.div>

          {/* Role Dynamic Switcher */}
          <motion.div
            variants={fadeUp}
            className="mt-4 flex items-center justify-center gap-2 text-lg sm:text-xl lg:text-2xl min-h-[40px]"
          >
            <span className="text-muted-foreground">I&apos;m an</span>
            <div className="relative h-[1.4em] overflow-hidden flex items-center">
              <AnimatePresence mode="wait">
                <motion.span
                  key={currentRole}
                  className="gradient-text font-semibold whitespace-nowrap"
                  initial={{ y: 15, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -15, opacity: 0 }}
                  transition={{
                    duration: 0.25,
                    ease: "easeInOut",
                  }}
                >
                  {data.roles[currentRole]}
                </motion.span>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Description */}
          <motion.p
            variants={fadeUp}
            className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            {data.description}
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={fadeUp}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Button
              size="lg"
              onClick={() => handleScroll(data.ctaPrimary?.href || "#projects")}
              className="group min-w-[180px]"
            >
              {data.ctaPrimary?.label || "View Projects"}
              <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            </Button>

            <Button
              variant="outline"
              size="lg"
              onClick={() => window.dispatchEvent(new Event("open-assistant"))}
              className="group min-w-[180px] border-accent/30 hover:border-accent/60 hover:bg-accent/5"
            >
              <MessageSquareText className="h-4 w-4 text-accent" />
              {data.ctaSecondary?.label || "Ask My AI"}
            </Button>
          </motion.div>

          {/* Tech proof strip */}
          <motion.div
            variants={fadeUp}
            className="mt-16 flex flex-wrap items-center justify-center gap-6 text-xs font-medium uppercase tracking-[0.15em] text-muted-foreground/60"
          >
            {["Python", "LangChain", "Gemini", "FastAPI", "Next.js", "AWS"].map(
              (tech) => (
                <span
                  key={tech}
                  className="transition-colors duration-300 hover:text-muted-foreground"
                >
                  {tech}
                </span>
              )
            )}
          </motion.div>
        </motion.div>
      </Container>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.8 }}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="h-5 w-5 text-muted-foreground/40" />
        </motion.div>
      </motion.div>
    </section>
  );
}
