import { useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import useLanguage from './hooks/useLanguage';
import { ui } from './data/ui';
import { refreshScenes, setupScenes } from './lib/scenes';
import { startSmoothScroll } from './lib/smoothScroll';
import SupernovaCanvas from './components/SupernovaCanvas';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Experience from './sections/Experience';
import Projects from './sections/Projects';
import Skills from './sections/Skills';
import Education from './sections/Education';
import Contact from './sections/Contact';

export default function App() {
  const { lang } = useLanguage();

  // Scroll suave (Lenis) e cenas de scroll; desfaz tudo ao desmontar.
  useEffect(() => startSmoothScroll(), []);
  useEffect(() => setupScenes(), []);

  // Ao mudar de língua os textos mudam de tamanho: recalcula as posições das cenas.
  useEffect(() => {
    refreshScenes();
  }, [lang]);

  return (
    // reducedMotion="user": sem animações para quem pede prefers-reduced-motion.
    <MotionConfig reducedMotion="user">
      <SupernovaCanvas />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-surface focus:px-4 focus:py-3"
      >
        {ui[lang].skip}
      </a>
      <Navbar />
      <main
        id="main"
        className="relative z-[2]"
      >
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
    </MotionConfig>
  );
}
