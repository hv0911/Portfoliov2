import {
  Code2,
  Brain,
  Server,
  Cloud,
  Wrench,
  Database,
  Cpu,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: string;
}

export interface SiteConfig {
  name: string;
  title: string;
  description: string;
  url: string;
  ogImage: string;
  creator: string;
  email: string;
  navigation: NavItem[];
  socialLinks: SocialLink[];
}

export const siteConfig: SiteConfig = {
  name: "Harsh Verma",
  title: "Harsh Verma — AI Engineer",
  description:
    "AI Engineer (3.5+ yrs) specializing in production RAG, agentic systems, and self-hosted LLM deployments for enterprise and government clients. Built and shipped bilingual RAG platforms (80K+ documents), MCP-based conversational analytics tools, and multi-agent orchestration systems.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  ogImage: "/og-image.png",
  creator: "Harsh Verma",
  email: "hv091101@gmail.com",
  navigation: [
    { label: "About", href: "/#about" },
    { label: "Stack", href: "/#stack" },
    { label: "Experience", href: "/#experience" },
    { label: "Projects", href: "/#projects" },
    { label: "Lab", href: "/#lab" },
    { label: "Blog", href: "/blog" },
    { label: "Resume", href: "/resume" },
    { label: "Contact", href: "/#contact" },
  ],
  socialLinks: [
    {
      label: "GitHub",
      href: "https://github.com/hv0911",
      icon: "github",
    },
    {
      label: "LinkedIn",
      href: "https://linkedin.com/in/harshverma991",
      icon: "linkedin",
    },
    {
      label: "Email",
      href: "mailto:hv091101@gmail.com",
      icon: "mail",
    },
  ],
};

/** Skill category metadata for the Stack section */
export interface SkillCategoryMeta {
  slug: string;
  label: string;
  icon: LucideIcon;
}

export const skillCategories: SkillCategoryMeta[] = [
  { slug: "ai-ml", label: "AI / LLM", icon: Brain },
  { slug: "backend", label: "Frameworks", icon: Server },
  { slug: "llm-providers", label: "Models / Serving", icon: Cpu },
  { slug: "programming", label: "Languages", icon: Code2 },
  { slug: "databases", label: "Vector / Data", icon: Database },
  { slug: "tools", label: "Evaluation / Safety", icon: Wrench },
  { slug: "cloud-devops", label: "Infrastructure", icon: Cloud },
];
