import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutExperience } from './components/AboutExperience';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ScrollProgress } from './components/ScrollProgress';
import { CommandPalette } from './components/CommandPalette';
import { PortfolioProvider } from './context/PortfolioContext';

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    }
    return 'dark';
  });
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('keerthi-theme', theme);
    } catch {
      // localStorage restricted
    }
  }, [theme]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setPaletteOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <PortfolioProvider>
      <div className="min-h-screen flex flex-col bg-zinc-50 text-zinc-900 dark:bg-[#070709] dark:text-zinc-100 transition-colors duration-200">
        <ScrollProgress />
        <Navbar />
        <main className="flex-1">
          <Hero
            theme={theme}
            onToggleTheme={setTheme}
            onOpenPalette={() => setPaletteOpen(true)}
          />
          <AboutExperience />
          <ProjectsSection />
          <SkillsSection />
          <ContactSection />
        </main>
        <Footer theme={theme} onToggleTheme={setTheme} />
        <CommandPalette
          open={paletteOpen}
          onClose={() => setPaletteOpen(false)}
          theme={theme}
          onToggleTheme={setTheme}
        />
      </div>
    </PortfolioProvider>
  );
}
