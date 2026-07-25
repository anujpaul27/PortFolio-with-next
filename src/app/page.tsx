import Hero from "./components/Hero";
import About from "./components/Skills";
import EducationExperience from "./components/EducationExperience";
import Projects from "./components/Projects";

export default function Home() {
  return (
    <>
      <Hero />
      <About/>
      <EducationExperience/>
      <Projects/>
    </>
  );
}
