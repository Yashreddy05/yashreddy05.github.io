import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/navbar/Navbar';
import { HeroSection } from './components/heroSection/HeroSection';
import { SkillSection } from './components/skillSection/SkillSection';
import { Experience } from './components/experience/Experience';
import { Projects } from './components/projects/Projects';
import { ContactMeSection } from './components/contactMe/ContactMe';
import { Footer } from './components/footer/Footer';
import { SearchModal } from './components/search/SearchModal';
import { ClickSpark } from './components/common/ClickSpark';
import { useKeyboardShortcut } from './hooks/useKeyboardShortcut';
import ProjectsLayout from './pages/ProjectsLayout';
import ResumeLayout from './pages/ResumeLayout';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const Home: React.FC = () => (
  <main className="home-container">
    <HeroSection />
    <SkillSection />
    <Experience />
    <Projects />
    <ContactMeSection />
    <Footer />
  </main>
);

export const AppContent: React.FC = () => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useKeyboardShortcut({
    key: 'k',
    ctrlOrMeta: true,
    onTrigger: () => setIsSearchOpen((prev) => !prev),
  });

  useKeyboardShortcut({
    key: '/',
    onTrigger: () => setIsSearchOpen(true),
  });

  return (
    <ClickSpark sparkColor="#ffffff" sparkSize={10} sparkRadius={18} sparkCount={8} duration={420}>
      <ScrollToTop />
      <Navbar onOpenSearch={() => setIsSearchOpen(true)} />
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<ProjectsLayout />} />
        <Route path="/resume" element={<ResumeLayout />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </ClickSpark>
  );
};

export const App: React.FC = () => (
  <BrowserRouter>
    <AppContent />
  </BrowserRouter>
);

export default App;
