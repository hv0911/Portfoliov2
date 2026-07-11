import { HeroSection } from "@/components/sections/hero";
import { AboutSection } from "@/components/sections/about";
import { StackSection } from "@/components/sections/stack";
import { ExperienceSection } from "@/components/sections/experience";
import { ProjectsSection } from "@/components/sections/projects";
import { LabSection } from "@/components/sections/lab";
import { ContactSection } from "@/components/sections/contact";
import {
  getHeroData,
  getAboutData,
  getExperienceData,
  getSkillsData,
  getProjectsData,
} from "@/lib/sanity/queries";

export default async function HomePage() {
  const [heroData, aboutData, experienceData, skillsData, projectsData] = await Promise.all([
    getHeroData(),
    getAboutData(),
    getExperienceData(),
    getSkillsData(),
    getProjectsData(),
  ]);

  const featured = projectsData.filter((p) => p.category === "featured");
  const lab = projectsData.filter((p) => p.category === "lab");

  return (
    <>
      <HeroSection data={heroData} />
      <AboutSection data={aboutData} />
      <StackSection data={skillsData} />
      <ExperienceSection data={experienceData} />
      <ProjectsSection data={featured} />
      <LabSection data={lab} />
      <ContactSection />
    </>
  );
}
