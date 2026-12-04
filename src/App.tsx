import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { CursorOrchestrator } from './components/CursorOrchestrator';
import { FlagshipsSection } from './components/FlagshipsSection';
import { FooterSection } from './components/FooterSection';
import { HeroSection } from './components/HeroSection';
import { MatrixSection } from './components/MatrixSection';
import { Navbar } from './components/Navbar';

const SECTION_IDS = ['intro', 'about', 'flagships', 'matrix', 'contact'];

export function App() {
  const [activeSection, setActiveSection] = useState('intro');

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      {
        rootMargin: '-35% 0px -50% 0px',
        threshold: 0,
      }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <CursorOrchestrator>
      <div className="relative min-h-screen bg-[#050505] text-[#f5f5f5]">
        <div className="relative z-20">
          <Navbar activeSection={activeSection} />

          <main>
            <HeroSection />
            <AboutSection />
            <FlagshipsSection />
            <MatrixSection />
          </main>

          <FooterSection />
        </div>
      </div>
    </CursorOrchestrator>
  );
}

export default App;
