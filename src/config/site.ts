import {
  Code2,
  Brain,
  Server,
  Cloud,
  Layout,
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
  title: "Harsh Verma — AI Engineer & Full Stack Developer",
  description:
    "AI Engineer specializing in production RAG systems, LLM applications, and full-stack development. Building intelligent systems with Python, LangChain, Google Gemini, and modern web technologies.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  ogImage: "/og-image.png",
  creator: "Harsh Verma",
  email: "harshverma@example.com",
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
      href: "https://github.com/harshverma",
      icon: "github",
    },
    {
      label: "LinkedIn",
      href: "https://linkedin.com/in/harshverma",
      icon: "linkedin",
    },
    {
      label: "Email",
      href: "mailto:harshverma@example.com",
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
  { slug: "programming", label: "Programming", icon: Code2 },
  { slug: "ai-ml", label: "AI & ML", icon: Brain },
  { slug: "llm-providers", label: "LLM Providers", icon: Cpu },
  { slug: "backend", label: "Backend", icon: Server },
  { slug: "databases", label: "Databases", icon: Database },
  { slug: "cloud-devops", label: "Cloud & DevOps", icon: Cloud },
  { slug: "frontend", label: "Frontend", icon: Layout },
  { slug: "tools", label: "Tools", icon: Wrench },
];
