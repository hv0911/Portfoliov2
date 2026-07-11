import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { getProjectsData } from "@/lib/sanity/queries";
import type { Metadata } from "next";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const allProjects = await getProjectsData();
  return allProjects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const allProjects = await getProjectsData();
  const project = allProjects.find((p) => p.slug === slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: project.title,
    description: project.overview,
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const allProjects = await getProjectsData();
  const project = allProjects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <Container className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold">Project Not Found</h1>
          <p className="mt-2 text-muted-foreground">
            This project doesn&apos;t exist or has been removed.
          </p>
          <Button asChild className="mt-6">
            <Link href="/#projects">
              <ArrowLeft className="h-4 w-4" />
              Back to Projects
            </Link>
          </Button>
        </div>
      </Container>
    );
  }

  return (
    <article className="pt-24 pb-16">
      <Container className="max-w-4xl">
        {/* Back button */}
        <Link
          href="/#projects"
          className="group mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          Back to Projects
        </Link>

        {/* Header */}
        <header className="mb-12">
          <Badge
            variant="accent"
            className="mb-4 text-xs uppercase tracking-wider"
          >
            {project.category === "lab" ? "AI Lab" : "Case Study"}
          </Badge>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            {project.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            {project.overview}
          </p>

          {/* Tech Stack */}
          <div className="mt-6 flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <Badge key={tech} variant="outline" className="text-xs">
                {tech}
              </Badge>
            ))}
          </div>
        </header>

        {/* Problem */}
        {project.problem && (
          <section className="mb-12">
            <h2 className="mb-4 text-xl font-semibold">Problem Statement</h2>
            <p className="leading-relaxed text-muted-foreground">
              {project.problem}
            </p>
          </section>
        )}

        {/* Responsibilities */}
        {project.responsibilities.length > 0 && (
          <section className="mb-12">
            <h2 className="mb-4 text-xl font-semibold">Key Responsibilities</h2>
            <ul className="space-y-2">
              {project.responsibilities.map((item, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 text-muted-foreground"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Engineering Decisions */}
        {project.decisions.length > 0 && (
          <section className="mb-12">
            <h2 className="mb-4 text-xl font-semibold">
              Engineering Decisions
            </h2>
            <div className="space-y-4">
              {project.decisions.map((decision, i) => (
                <div
                  key={i}
                  className="rounded-lg border border-border bg-card/50 p-4"
                >
                  <div className="flex items-start gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent/10 text-xs font-semibold text-accent">
                      {i + 1}
                    </span>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {decision}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Challenges */}
        {project.challenges.length > 0 && (
          <section className="mb-12">
            <h2 className="mb-4 text-xl font-semibold">Challenges</h2>
            <ul className="space-y-2">
              {project.challenges.map((challenge, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 text-muted-foreground"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-500" />
                  {challenge}
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Lessons Learned */}
        {project.lessonsLearned.length > 0 && (
          <section className="mb-12">
            <h2 className="mb-4 text-xl font-semibold">Lessons Learned</h2>
            <div className="space-y-3">
              {project.lessonsLearned.map((lesson, i) => (
                <div
                  key={i}
                  className="rounded-lg border border-accent/10 bg-accent/5 p-4"
                >
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {lesson}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Footer CTA */}
        <div className="mt-16 rounded-xl border border-border bg-card/50 p-8 text-center">
          <h3 className="text-lg font-semibold">Interested in this work?</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Let&apos;s discuss how I can bring similar engineering to your team.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Button asChild variant="accent">
              <Link href="/#contact">Get in Touch</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/#projects">More Projects</Link>
            </Button>
          </div>
        </div>
      </Container>
    </article>
  );
}
