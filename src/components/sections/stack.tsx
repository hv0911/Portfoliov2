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
          description="The tools and technologies I use to build production AI systems and full-stack applications."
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

            const Icon = category.icon;

            return (
              <motion.div
                key={category.slug}
                variants={fadeUp}
                className="card-glow group rounded-xl border border-border bg-card/50 p-5 transition-all duration-300 hover:border-border/80 hover:bg-card"
              >
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/10 text-accent transition-colors group-hover:bg-accent/15">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="text-sm font-semibold">{category.label}</h3>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {categorySkills.map((skill) => (
                    <Badge
                      key={skill._id || skill.id}
                      variant="secondary"
                      className="text-xs font-normal transition-colors hover:bg-accent/10 hover:text-accent"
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
