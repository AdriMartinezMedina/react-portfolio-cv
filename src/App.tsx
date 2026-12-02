import { About } from './components/About';
import { Contact, Footer } from './components/Contact';
import { EducationSection } from './components/EducationSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <ExperienceSection />
        <EducationSection />
        <SkillsSection />
        <ProjectsSection />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
