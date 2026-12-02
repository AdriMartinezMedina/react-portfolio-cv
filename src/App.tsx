import { About } from './components/About';
import { Contact } from './components/Contact';
import { EducationSection } from './components/EducationSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProjectsSection } from './components/ProjectsSection';
import { Recommendations } from './components/Recommendations';
import { SkillsSection } from './components/SkillsSection';

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <ExperienceSection />
        <Recommendations />
        <EducationSection />
        <SkillsSection />
        <ProjectsSection />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
