'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { Project } from '@/data/portfolio';
import Navbar from './Navbar';
import Hero from './Hero';
import ProjectsSection from './ProjectsSection';
import StackSection from './StackSection';
import JourneySection from './JourneySection';
import AboutSection from './AboutSection';
import ContactSection from './ContactSection';
import Footer from './Footer';
import ProjectModal from './ProjectModal';
import Toast from './Toast';

export default function PortfolioClient() {
  const [isDark, setIsDark] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains('dark-theme'));
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage(null);
    }, 2400);
  }, []);

  const handleToggleTheme = useCallback(() => {
    setIsDark((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle('dark-theme', next);
      try {
        localStorage.setItem('kelmounj_blush_theme', next ? 'dark' : 'light');
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  const fallbackCopy = useCallback(
    (text: string) => {
      const el = document.createElement('textarea');
      el.value = text;
      el.style.position = 'fixed';
      el.style.opacity = '0';
      document.body.appendChild(el);
      el.select();
      try {
        document.execCommand('copy');
        showToast(`Copied "${text}"`);
      } catch {
        showToast(`Selected: ${text}`);
      }
      document.body.removeChild(el);
    },
    [showToast]
  );

  const handleCopy = useCallback(
    (text: string) => {
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        navigator.clipboard
          .writeText(text)
          .then(() => showToast(`Copied "${text}"`))
          .catch(() => fallbackCopy(text));
      } else {
        fallbackCopy(text);
      }
    },
    [fallbackCopy, showToast]
  );

  return (
    <>
      <Navbar isDark={isDark} onToggleTheme={handleToggleTheme} />
      <main id="top" className="relative blush-grid">
        <Hero onCopy={handleCopy} />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <StackSection />
        <JourneySection />
        <AboutSection onCopy={handleCopy} />
        <ContactSection onShowToast={showToast} />
      </main>
      <Footer />
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <Toast message={toastMessage} />
    </>
  );
}
