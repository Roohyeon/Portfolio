import { useState } from 'react';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Projects from './components/Projects';
import CaseModal from './components/CaseModal';
import About from './components/About';
import Skills from './components/Skills';
import Career from './components/Career';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { projects } from './data/projects';
import type { Project } from './data/types';

export default function App() {
  const [openProject, setOpenProject] = useState<Project | null>(null);

  return (
    <>
      <Nav />
      <Hero />
      <main className="container">
        <Projects projects={projects} onOpen={setOpenProject} />
        <About />
        <Skills />
        <Career />
        <Education />
        <Contact />
      </main>
      <Footer />
      <CaseModal project={openProject} onClose={() => setOpenProject(null)} />
    </>
  );
}
