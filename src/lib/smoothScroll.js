// Scroll suave (Lenis) ligado ao GSAP/ScrollTrigger, para transições fluidas entre secções.
// Com movimento reduzido não se cria: o scroll fica o nativo do browser.
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let lenis = null;

export function startSmoothScroll() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};
  lenis = new Lenis({ lerp: 0.09, anchors: { offset: 0 }, wheelMultiplier: 0.9 });
  lenis.on('scroll', ScrollTrigger.update);
  const raf = (time) => lenis?.raf(time * 1000);
  gsap.ticker.add(raf);
  gsap.ticker.lagSmoothing(0);
  return () => {
    gsap.ticker.remove(raf);
    lenis?.destroy();
    lenis = null;
  };
}

// Bloqueia/desbloqueia o scroll da página (usado pela constelação de projetos).
export function stopScroll() {
  lenis?.stop();
  document.documentElement.style.overflow = 'hidden';
}

export function startScroll() {
  document.documentElement.style.overflow = '';
  lenis?.start();
}

// Vai até uma posição ou elemento; `immediate` salta sem animação.
export function scrollToTarget(target, { immediate = false, offset = 0, onComplete } = {}) {
  if (lenis) {
    lenis.scrollTo(target, { immediate, offset, duration: 1.4, onComplete, force: true });
    return;
  }
  const top = typeof target === 'number' ? target : target.getBoundingClientRect().top + window.scrollY + offset;
  window.scrollTo({ top, behavior: immediate ? 'auto' : 'smooth' });
  onComplete?.();
}
