"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, FlaskConical, Clock } from "lucide-react";
import { Container } from "@/components/layout/container";
import { SectionWrapper } from "@/components/shared/section-wrapper";
import { SectionHeading } from "@/components/shared/section-heading";
import { Badge } from "@/components/ui/badge";
import type { Project } from "@/types";
import {
  fadeUp,
  staggerContainer,
  cardHover,
  viewportOnce,
} from "@/lib/animations";

interface LabSectionProps {
  data: Project[];
}

export function LabSection({ data }: LabSectionProps) {
  const sorted = [...data].sort((a, b) => a.order - b.order);

  return (
    <SectionWrapper id="lab">
      <Container>
        <SectionHeading
          id="lab-heading"
          label="AI Laboratory"
          title="Personal AI Experiments"
          description="Side projects exploring AI capabilities — from RAG assistants to document intelligence tools."
        />

        <motion.div
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {sorted.map((project) => {
            const isComingSoon = project.comingSoon;

            const CardContent = (
              <div className="card-glow flex h-full flex-col rounded-xl border border-border bg-card/50 p-6 transition-all duration-300 hover:border-accent/20 hover:bg-card">
                {/* Header */}
                <div className="mb-4 flex items-center gap-2">
                  <Badge
                    variant="secondary"
                    className="text-[10px] uppercase tracking-wider"
                  >
                    <FlaskConical className="mr-1 h-3 w-3" />
                    Lab
                  </Badge>
                  {isComingSoon && (
                    <Badge
                      variant="outline"
                      className="text-[10px] text-muted-foreground"
                    >
                      <Clock className="mr-1 h-3 w-3" />
                      Coming Soon
                    </Badge>
                  )}
                </div>

                {/* Title */}
                <h3 className="mb-2 text-lg font-semibold leading-tight transition-colors group-hover:text-accent">
                  {project.title}
                </h3>

                {/* Overview */}
                <p className="mb-4 flex-1 text-sm leading-relaxed text-muted-foreground line-clamp-3">
                  {project.overview}
                </p>

                {/* Tech */}
                <div className="mb-4 flex flex-wrap gap-1">
                  {project.techStack.slice(0, 4).map((tech) => (
                    <Badge
                      key={tech}
                      variant="outline"
                      className="text-[10px] font-normal"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>

                {/* CTA */}
                {!isComingSoon && (
                  <div className="flex items-center gap-1 text-sm font-medium text-accent">
                    View Project
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                )}
              </div>
            );

            if (isComingSoon) {
              return (
                <motion.div
                  key={project._id || project.id}
                  variants={fadeUp}
                  className="opacity-70"
                >
                  {CardContent}
                </motion.div>
              );
            }

            return (
              <motion.div
                key={project._id || project.id}
                variants={fadeUp}
                whileHover={cardHover}
              >
                <Link
                  href={
                    project.liveUrl?.startsWith("#")
                      ? project.liveUrl
                      : `/projects/${project.slug}`
                  }
                  className="group block h-full"
                >
                  {CardContent}
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </Container>
    </SectionWrapper>
  );
}
