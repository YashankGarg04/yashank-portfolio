import type { Metadata } from "next";
import Section from "@/components/Section";
import ProjectsSection from "@/components/ProjectsSection";

export const revalidate = 3600;
export const metadata: Metadata = { title: "Projects" };

export default function ProjectsPage() {
  return (
    <Section title="Projects">
      <ProjectsSection repoLimit={24} />
    </Section>
  );
}