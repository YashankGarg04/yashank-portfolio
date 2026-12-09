import Hero from "@/components/Hero";
import Section from "@/components/Section";
import ExperienceEducationTabs from "@/components/ExperienceEducationTabs";
import AchievementsStrip from "@/components/AchievementsStrip";
import SkillsGrid from "@/components/SkillsGrid";
import ProjectsSection from "@/components/ProjectsSection";
import { portfolio } from "@/data/portfolio";

export const revalidate = 3600;

export default function Home() {
  const { profile, experience, education, skills, achievements } = portfolio;
  return (
    <>
      <Hero profile={profile} />
      <Section id="background" title="Background">
        <ExperienceEducationTabs experience={experience} education={education} />
      </Section>
      {achievements.length > 0 && <AchievementsStrip items={achievements} />}
      <Section id="projects" title="Featured Projects" action={{ href: "/projects", label: "All projects" }}>
        <ProjectsSection flagshipLimit={4} repoLimit={6} />
      </Section>
      <Section id="skills" title="Technical Skills">
        <SkillsGrid skills={skills} />
      </Section>
    </>
  );
}