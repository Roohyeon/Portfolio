import { useEffect, useState } from 'react';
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
import { featuredProjects, moreProjects } from './data/projects';
import type { Project } from './data/types';

export default function App() {
  const [openProject, setOpenProject] = useState<Project | null>(null);

  // 섹션이 화면에 들어오면 제목, 내용 순서로 한 번씩 페이드인
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const sections = Array.from(document.querySelectorAll<HTMLElement>('main .section'));
    sections.forEach((sec) => {
      Array.from(sec.children).forEach((el, i) => {
        el.classList.add('reveal');
        (el as HTMLElement).style.transitionDelay = `${Math.min(i, 4) * 0.15}s`;
      });
    });
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add('in');
          io.unobserve(e.target);
        });
      },
      { threshold: 0, rootMargin: '0px 0px -15% 0px' },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  // 인쇄(PDF)할 때는 접어 둔 "더 보기"도 모두 펼쳐서 출력
  useEffect(() => {
    const openAll = () => document.querySelectorAll('details').forEach((d) => (d.open = true));
    window.addEventListener('beforeprint', openAll);
    return () => window.removeEventListener('beforeprint', openAll);
  }, []);

  return (
    <>
      <Nav />
      <Hero />
      <main className="container">
        <About />
        <Projects featured={featuredProjects} more={moreProjects} onOpen={setOpenProject} />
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
