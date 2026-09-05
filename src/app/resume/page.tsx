import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { PrintButton } from "@/components/shared/print-button";
import { getResumeData } from "@/lib/sanity/queries";
import { Mail, Linkedin, Github, MapPin, Briefcase, GraduationCap, Settings, Download } from "lucide-react";
import { siteConfig } from "@/config/site";
import type { ResumeSection } from "@/types";

export const metadata: Metadata = {
  title: "Resume",
  description: "Harsh Verma's Professional Resume — AI Engineer.",
};

const iconMap: Record<string, React.ReactNode> = {
  experience: <Briefcase className="h-5 w-5 text-accent" />,
  education: <GraduationCap className="h-5 w-5 text-accent" />,
  skills: <Settings className="h-5 w-5 text-accent" />,
};

export default async function ResumePage() {
  const sections: ResumeSection[] = await getResumeData();

  return (
    <div className="pt-28 pb-20 min-h-screen">
      <Container className="max-w-4xl">
        {/* Actions header (Hidden in print) */}
        <div className="flex justify-end gap-3 mb-8 no-print">
          <a
            href="/HARSH_VERMA_RESUME.pdf"
            download
            className="inline-flex items-center gap-2 rounded-lg border border-border/50 bg-card/50 px-4 py-2 text-sm font-medium text-foreground hover:bg-accent/10 hover:border-accent/40 transition-all"
          >
            <Download className="h-4 w-4" />
            Download PDF
          </a>
          <PrintButton />
        </div>

        {/* Paper Container */}
        <div className="border border-border/60 bg-card/20 rounded-2xl p-8 sm:p-12 shadow-xl print-layout">

          {/* Header */}
          <header className="border-b border-border/50 pb-8 mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight bg-gradient-to-b from-foreground via-foreground to-foreground/80 bg-clip-text text-transparent">
                Harsh Verma
              </h1>
              <p className="text-lg text-accent font-semibold mt-1">
                AI Engineer
              </p>
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground mt-2">
                <MapPin className="h-3.5 w-3.5" />
                Indore, Madhya Pradesh
              </div>
            </div>

            {/* Contacts details */}
            <div className="flex flex-col gap-2.5 text-sm text-muted-foreground w-full md:w-auto">
              <a
                href="mailto:hv091101@gmail.com"
                className="flex items-center gap-2 hover:text-foreground transition-colors"
              >
                <Mail className="h-4 w-4 text-accent/80 shrink-0" />
                hv091101@gmail.com
              </a>
              <a
                href={siteConfig.socialLinks.find((l) => l.icon === "linkedin")?.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-foreground transition-colors"
              >
                <Linkedin className="h-4 w-4 text-accent/80 shrink-0" />
                linkedin.com/in/harshverma991
              </a>
              <a
                href={siteConfig.socialLinks.find((l) => l.icon === "github")?.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-foreground transition-colors"
              >
                <Github className="h-4 w-4 text-accent/80 shrink-0" />
                github.com/hv0911
              </a>
            </div>
          </header>

          {/* Sections List */}
          <div className="space-y-8">
            {sections.map((section) => (
              <section key={section.type} className="grid md:grid-cols-12 gap-6 items-start">

                {/* Left meta columns */}
                <div className="md:col-span-3 flex items-center md:items-start gap-2 pt-1 border-b md:border-b-0 border-border/20 pb-2 md:pb-0">
                  <div className="p-1.5 rounded-lg bg-accent/10">
                    {iconMap[section.type] || <Briefcase className="h-5 w-5 text-accent" />}
                  </div>
                  <h2 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mt-1">
                    {section.title}
                  </h2>
                </div>

                {/* Right detail columns */}
                <div className="md:col-span-9 space-y-6">
                  {section.items.map((item, idx) => (
                    <div key={idx} className="space-y-2">
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-1">
                        <h3 className="text-base font-bold text-foreground">
                          {item.title}
                        </h3>
                        {item.period && (
                          <span className="text-xs text-muted-foreground bg-muted/40 border border-border/40 rounded-full px-2.5 py-0.5 font-medium shrink-0">
                            {item.period}
                          </span>
                        )}
                      </div>

                      {item.subtitle && (
                        <p className="text-xs font-semibold text-accent/90 mt-0.5">
                          {item.subtitle}
                        </p>
                      )}

                      {item.description && (
                        <p className="text-sm leading-relaxed text-muted-foreground/90">
                          {item.description}
                        </p>
                      )}

                      {item.details && item.details.length > 0 && (
                        <ul className="space-y-1.5 pl-4 list-disc text-sm text-muted-foreground/80">
                          {item.details.map((detail, dIdx) => (
                            <li key={dIdx} className="leading-relaxed">
                              {detail}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>

              </section>
            ))}
          </div>

        </div>
      </Container>
    </div>
  );
}
