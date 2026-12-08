import { Contact } from "@/components/sections/Contact";
import { ExperienceEducation } from "@/components/sections/ExperienceEducation";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { TechStack } from "@/components/sections/TechStack";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Projects />
      <ExperienceEducation />
      <TechStack />
      <Contact />
    </>
  );
}
