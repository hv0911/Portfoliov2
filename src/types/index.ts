/* ============================================
   Core Application Types
   ============================================ */

/** Hero section content */
export interface HeroContent {
  headline: string;
  subtitle: string;
  description: string;
  ctaPrimary: { label: string; href: string };
  ctaSecondary: { label: string; href: string };
  roles: string[];
}

/** About section content */
export interface AboutContent {
  bio: string;
  focusAreas: string[];
  profileImage?: string;
  stats: { label: string; value: string }[];
}

/** Experience entry */
export interface ExperienceEntry {
  id: string;
  role: string;
  company: string;
  companyDescription?: string;
  period: string;
  description: string;
  achievements: string[];
  techStack: string[];
  order: number;
}

/** Skill item */
export interface Skill {
  id: string;
  name: string;
  category: string;
  icon?: string;
  order: number;
}

/** Project / Case Study */
export interface Project {
  id: string;
  slug: string;
  title: string;
  overview: string;
  problem?: string;
  architectureImage?: string;
  responsibilities: string[];
  techStack: string[];
  challenges: string[];
  decisions: string[];
  lessonsLearned: string[];
  screenshots: string[];
  category: "featured" | "lab";
  liveUrl?: string;
  githubUrl?: string;
  order: number;
  comingSoon?: boolean;
}

/** Blog post */
export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  coverImage?: string;
  publishedAt: string;
  readingTime: number;
  categories: string[];
}

/** Blog category */
export interface BlogCategory {
  id: string;
  name: string;
  slug: string;
}

/** Resume section */
export interface ResumeSection {
  type: "education" | "experience" | "skills" | "certifications";
  title: string;
  items: ResumeItem[];
}

export interface ResumeItem {
  title: string;
  subtitle?: string;
  period?: string;
  description?: string;
  details?: string[];
}

/** Contact form data */
export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

/** AI Assistant message */
export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  isStreaming?: boolean;
}

/** Assistant suggested question */
export interface SuggestedQuestion {
  label: string;
  question: string;
}
