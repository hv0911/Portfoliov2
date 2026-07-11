"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Container } from "@/components/layout/container";
import { SectionWrapper } from "@/components/shared/section-wrapper";
import { SectionHeading } from "@/components/shared/section-heading";
import type { AboutContent } from "@/types";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/animations";

interface AboutSectionProps {
  data: AboutContent;
}

export function AboutSection({ data }: AboutSectionProps) {
  return (
    <SectionWrapper id="about">
      <Container>
        <SectionHeading
          id="about-heading"
          label="About"
          title="Engineering Mindset"
          description="Building at the intersection of AI and software engineering."
        />

        <motion.div
          className="grid gap-12 lg:grid-cols-5 lg:gap-16 items-center"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {/* Profile Image */}
          <motion.div
            variants={fadeUp}
            className="lg:col-span-2 flex justify-center lg:justify-start"
          >
            <div className="relative">
              {/* Gradient border ring */}
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-accent/30 via-purple-500/20 to-blue-500/10 blur-sm" />
              <div className="relative h-64 w-64 overflow-hidden rounded-2xl border border-border sm:h-72 sm:w-72">
                <Image
                  src={data.profileImage || "/images/profile_photo.jpg"}
                  alt="Harsh Verma — AI Engineer"
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 640px) 256px, 288px"
                  priority
                />
              </div>
            </div>
          </motion.div>

          {/* Bio Content */}
          <motion.div variants={fadeUp} className="lg:col-span-3 space-y-6">
            <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
              {data.bio}
            </p>

            {/* Focus Areas */}
            <div className="flex flex-wrap gap-2">
              {data.focusAreas.map((area) => (
                <span
                  key={area}
                  className="rounded-lg border border-border bg-muted/50 px-3 py-1.5 text-sm text-foreground transition-colors hover:border-accent/30 hover:bg-accent/5"
                >
                  {area}
                </span>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 gap-4 pt-4 sm:grid-cols-3">
              {data.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-border bg-card/50 px-4 py-4 text-center"
                >
                  <div className="text-xl font-bold gradient-text">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-xs text-muted-foreground">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </Container>
    </SectionWrapper>
  );
}
