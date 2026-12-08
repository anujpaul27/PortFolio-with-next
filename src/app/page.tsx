import Hero from "./components/Hero";
import About from "./components/Skills";
import EducationExperience from "./components/EducationExperience";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className=" ">
      <Hero />
      <About/>
      <EducationExperience/>
      <Projects/>
      <Contact/>
      {/* Adding footer with dynamic */}
      <Footer/>
    </div>
  );
}
