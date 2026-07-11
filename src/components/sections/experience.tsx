"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { Container } from "@/components/layout/container";
import { SectionWrapper } from "@/components/shared/section-wrapper";
import { SectionHeading } from "@/components/shared/section-heading";
import { Badge } from "@/components/ui/badge";
import type { ExperienceEntry } from "@/types";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/animations";

interface ExperienceSectionProps {
  data: ExperienceEntry[];
}

export function ExperienceSection({ data }: ExperienceSectionProps) {
  const sortedEntries = [...data].sort((a, b) => a.order - b.order);

  return (
    <SectionWrapper id="experience">
      <Container>
        <SectionHeading
          id="experience-heading"
          label="Experience"
          title="Professional Journey"
          description="Building enterprise and government solutions with a focus on AI engineering."
        />

        <div className="relative mx-auto max-w-3xl">
          {/* Timeline line */}
          <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-accent/50 via-border to-transparent md:left-1/2 md:-translate-x-px" />

          <motion.div
            className="space-y-12"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            {sortedEntries.map((entry, index) => (
              <motion.div
                key={entry._id || entry.id}
                variants={fadeUp}
                className={`relative flex flex-col gap-4 pl-12 md:pl-0 ${
                  index % 2 === 0
                    ? "md:flex-row"
                    : "md:flex-row-reverse"
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-2.5 top-1 flex h-3 w-3 items-center justify-center md:left-1/2 md:-translate-x-1.5">
                  <div className="h-3 w-3 rounded-full border-2 border-accent bg-background" />
                </div>

                {/* Content card */}
                <div
                  className={`w-full rounded-xl border border-border bg-card/50 p-6 transition-all duration-300 hover:border-border/80 hover:bg-card md:w-[calc(50%-2rem)] ${
                    index % 2 === 0 ? "md:mr-auto" : "md:ml-auto"
                  }`}
                >
                  {/* Header */}
                  <div className="mb-4 flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10">
                      <Briefcase className="h-4 w-4 text-accent" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold leading-tight">
                        {entry.role}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {entry.company}
                      </p>
                      <p className="mt-0.5 text-xs text-muted-foreground/70">
                        {entry.period}
                      </p>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                    {entry.description}
                  </p>

                  {/* Achievements */}
                  <ul className="mb-4 space-y-1.5">
                    {entry.achievements.slice(0, 4).map((achievement, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-sm text-muted-foreground"
                      >
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                        {achievement}
                      </li>
                    ))}
                  </ul>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-1">
                    {entry.techStack.slice(0, 8).map((tech) => (
                      <Badge
                        key={tech}
                        variant="outline"
                        className="text-[10px] font-normal"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </Container>
    </SectionWrapper>
  );
}
