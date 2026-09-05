"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/layout/container";
import { SectionWrapper } from "@/components/shared/section-wrapper";
import { SectionHeading } from "@/components/shared/section-heading";
import { Badge } from "@/components/ui/badge";
import type { Skill } from "@/types";
import { skillCategories } from "@/config/site";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/animations";

interface StackSectionProps {
  data: Skill[];
}

export function StackSection({ data }: StackSectionProps) {
  return (
    <SectionWrapper id="stack">
      <Container>
        <SectionHeading
          id="stack-heading"
          label="Technology Stack"
          title="AI Engineering Stack"
          description="The tools and technologies I use to build production AI systems and intelligent applications."
        />

        <motion.div
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {skillCategories.map((category) => {
            const categorySkills = data
              .filter((s) => s.category === category.slug)
              .sort((a, b) => a.order - b.order);

            if (categorySkills.length === 0) return null;

            const isFeatured = category.slug === "ai-ml";
            const Icon = category.icon;

            return (
              <motion.div
                key={category.slug}
                variants={fadeUp}
                className={`card-glow group rounded-xl border p-5 transition-all duration-300 ${
                  isFeatured
                    ? "sm:col-span-2 border-accent/40 bg-gradient-to-br from-accent/[0.04] via-card/70 to-purple-500/[0.03] hover:border-accent/70"
                    : "border-border bg-card/50 hover:border-border/80 hover:bg-card"
                }`}
              >
                <div className="mb-4 flex items-center gap-3">
                  <div className={`flex h-9 w-9 items-center justify-center rounded-lg transition-colors ${
                    isFeatured
                      ? "bg-accent/20 text-accent animate-pulse"
                      : "bg-accent/10 text-accent group-hover:bg-accent/15"
                  }`}>
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="text-sm font-semibold flex items-center gap-2">
                    {category.label}
                    {isFeatured && (
                      <span className="inline-flex items-center rounded-full bg-accent/20 px-1.5 py-0.5 text-[10px] font-medium text-accent">
                        Specialty
                      </span>
                    )}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {categorySkills.map((skill) => (
                    <Badge
                      key={skill._id || skill.id}
                      variant={isFeatured ? "default" : "secondary"}
                      className={`text-xs font-normal transition-colors ${
                        isFeatured
                          ? "bg-accent/10 text-accent hover:bg-accent/20 border border-accent/20"
                          : "hover:bg-accent/10 hover:text-accent"
                      }`}
                    >
                      {skill.name}
                    </Badge>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </Container>
    </SectionWrapper>
  );
}
