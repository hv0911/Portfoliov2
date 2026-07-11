"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ExternalLink } from "lucide-react";
import { Container } from "@/components/layout/container";
import { SectionWrapper } from "@/components/shared/section-wrapper";
import { SectionHeading } from "@/components/shared/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Project } from "@/types";
import {
  fadeUp,
  staggerContainer,
  cardHover,
  viewportOnce,
} from "@/lib/animations";

interface ProjectsSectionProps {
  data: Project[];
}

export function ProjectsSection({ data }: ProjectsSectionProps) {
  const sorted = [...data].sort((a, b) => a.order - b.order);

  return (
    <SectionWrapper id="projects">
      <Container>
        <SectionHeading
          id="projects-heading"
          label="Projects"
          title="Featured Work"
          description="Technical case studies from enterprise and government projects. Architecture, decisions, and engineering challenges."
        />

        <motion.div
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {sorted.map((project) => (
            <motion.div
              key={project._id || project.id}
              variants={fadeUp}
              whileHover={cardHover}
            >
              <Link
                href={`/projects/${project.slug}`}
                className="group block h-full"
              >
                <div className="card-glow flex h-full flex-col rounded-xl border border-border bg-card/50 p-6 transition-all duration-300 hover:border-accent/20 hover:bg-card">
                  {/* Category tag */}
                  <div className="mb-4">
                    <Badge variant="accent" className="text-[10px] uppercase tracking-wider">
                      Case Study
                    </Badge>
                  </div>

                  {/* Title */}
                  <h3 className="mb-2 text-lg font-semibold leading-tight transition-colors group-hover:text-accent">
                    {project.title}
                  </h3>

                  {/* Overview */}
                  <p className="mb-4 flex-1 text-sm leading-relaxed text-muted-foreground line-clamp-3">
                    {project.overview}
                  </p>

                  {/* Tech Stack */}
                  <div className="mb-4 flex flex-wrap gap-1">
                    {project.techStack.slice(0, 5).map((tech) => (
                      <Badge
                        key={tech}
                        variant="outline"
                        className="text-[10px] font-normal"
                      >
                        {tech}
                      </Badge>
                    ))}
                    {project.techStack.length > 5 && (
                      <Badge
                        variant="outline"
                        className="text-[10px] font-normal text-muted-foreground"
                      >
                        +{project.techStack.length - 5}
                      </Badge>
                    )}
                  </div>

                  {/* CTA */}
                  <div className="flex items-center gap-1 text-sm font-medium text-accent">
                    Read Case Study
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </SectionWrapper>
  );
}
