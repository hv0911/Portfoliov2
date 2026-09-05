import { client } from "./client";
import type { HeroContent, AboutContent, ExperienceEntry, Skill, Project } from "@/types";

// ==========================================
// GROQ Queries
// ==========================================

export const heroQuery = `*[_type == "hero"][0] {
  headline,
  subtitle,
  description,
  ctaPrimary,
  ctaSecondary,
  roles
}`;

export const aboutQuery = `*[_type == "about"][0] {
  bio,
  focusAreas,
  "profileImage": profileImage.asset->url,
  stats
}`;

export const experienceQuery = `*[_type == "experience"] | order(order asc) {
  _id,
  role,
  company,
  companyDescription,
  period,
  description,
  achievements,
  techStack,
  order
}`;

export const skillsQuery = `*[_type == "skill"] | order(order asc) {
  _id,
  name,
  category,
  order
}`;

export const projectsQuery = `*[_type == "project"] | order(order asc) {
  _id,
  slug,
  title,
  overview,
  problem,
  "architectureImage": architectureImage.asset->url,
  responsibilities,
  techStack,
  challenges,
  decisions,
  lessonsLearned,
  screenshots,
  category,
  liveUrl,
  githubUrl,
  order,
  comingSoon
}`;

// ==========================================
// Data Fetch Functions (with placeholders)
// ==========================================

export async function getHeroData(): Promise<HeroContent> {
  try {
    const data = await client.fetch<HeroContent>(heroQuery);
    return data || (await import("../data")).heroContent;
  } catch (error) {
    console.error("Error fetching hero from Sanity, using fallback:", error);
    return (await import("../data")).heroContent;
  }
}

export async function getAboutData(): Promise<AboutContent> {
  try {
    const data = await client.fetch<AboutContent>(aboutQuery);
    return data || (await import("../data")).aboutContent;
  } catch (error) {
    console.error("Error fetching about from Sanity, using fallback:", error);
    return (await import("../data")).aboutContent;
  }
}

export async function getExperienceData(): Promise<ExperienceEntry[]> {
  try {
    const data = await client.fetch<ExperienceEntry[]>(experienceQuery);
    return data && data.length > 0 ? data : (await import("../data")).experienceEntries;
  } catch (error) {
    console.error("Error fetching experience from Sanity, using fallback:", error);
    return (await import("../data")).experienceEntries;
  }
}

export async function getSkillsData(): Promise<Skill[]> {
  try {
    const data = await client.fetch<Skill[]>(skillsQuery);
    return data && data.length > 0 ? data : (await import("../data")).skills;
  } catch (error) {
    console.error("Error fetching skills from Sanity, using fallback:", error);
    return (await import("../data")).skills;
  }
}

export async function getProjectsData(): Promise<Project[]> {
  try {
    const data = await client.fetch<Project[]>(projectsQuery);
    if (data && data.length > 0) return data;
    const { featuredProjects, labProjects } = await import("../data");
    return [...featuredProjects, ...labProjects];
  } catch (error) {
    console.error("Error fetching projects from Sanity, using fallback:", error);
    const { featuredProjects, labProjects } = await import("../data");
    return [...featuredProjects, ...labProjects];
  }
}

export const blogPostsQuery = `*[_type == "blogPost"] | order(publishedAt desc) {
  _id,
  slug,
  title,
  excerpt,
  publishedAt,
  readingTime,
  categories
}`;

export const resumeQuery = `*[_type == "resume"] {
  _id,
  type,
  title,
  items[] {
    title,
    subtitle,
    period,
    description,
    details
  }
}`;

export async function getBlogPosts(): Promise<unknown[]> {
  try {
    const data = await client.fetch<unknown[]>(blogPostsQuery);
    return data && data.length > 0 ? data : (await import("../data")).blogPosts;
  } catch (error) {
    console.error("Error fetching blog posts from Sanity, using fallback:", error);
    return (await import("../data")).blogPosts;
  }
}

export async function getResumeData(): Promise<unknown[]> {
  try {
    const data = await client.fetch<unknown[]>(resumeQuery);
    return data && data.length > 0 ? data : (await import("../data")).resumeData;
  } catch (error) {
    console.error("Error fetching resume from Sanity, using fallback:", error);
    return (await import("../data")).resumeData;
  }
}
