import About from "./assets/components/About";
import ContactSection from "./assets/components/Contact";
import Hero from "./assets/components/Hero";
import Navbar from "./assets/components/Navbar";
import ProjectSection from "./assets/components/Projects";
import Services from "./assets/components/Services";
import SkillsSection from "./assets/components/SkillsSection";

const App = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <About />
      <SkillsSection />
      <Services />
      <ProjectSection />
      <ContactSection />
    </div>
  );
};

export default App;
