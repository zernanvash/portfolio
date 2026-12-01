import { useEffect, useState } from 'react';
import { RetroBackgroundArt } from './components/RetroBackgroundArt';
import { TopBar } from './components/TopBar';
import { Hero } from './components/Hero';
import { AboutSection, SkillsAndCredentialsSection, ContactSection } from './components/DossierSections';
import { ProjectsSection } from './components/ProjectsSection';
import { CommandTerminal } from './components/CommandTerminal';

export function App() {
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleJumpSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen overflow-x-clip">
      <RetroBackgroundArt />

      <div className="relative z-10">
        <TopBar onOpenPalette={() => setPaletteOpen(true)} />

        <main className="overflow-x-clip pb-10">
          <Hero onOpenPalette={() => setPaletteOpen(true)} />
          <AboutSection />
          <ProjectsSection />
          <SkillsAndCredentialsSection />
          <ContactSection />
        </main>
      </div>

      <CommandTerminal
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onJumpSection={handleJumpSection}
      />
    </div>
  );
}

export default App;
