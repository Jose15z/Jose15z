import { Hero } from "@/components/hero/Hero";
import { About } from "@/components/about/About";
import { SelectedWork } from "@/components/projects/SelectedWork";
import { MoreProjects } from "@/components/projects/MoreProjects";
import { Experience } from "@/components/experience/Experience";
import { Constellation } from "@/components/skills/Constellation";
import { Resume } from "@/components/resume/Resume";
import { Contact } from "@/components/contact/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <SelectedWork />
      <MoreProjects />
      <Experience />
      <Constellation />
      <Resume />
      <Contact />
    </>
  );
}
