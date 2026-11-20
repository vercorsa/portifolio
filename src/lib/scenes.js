// Coreografia do scroll (GSAP + ScrollTrigger).
// Cena 1: a supernova cresce do canto até engolir o ecrã e o nome desfaz-se → clarão.
// Cena 2: resto da explosão no topo; textos revelados. Projetos: pista horizontal fixa.
// Contacto: a explosão colapsa numa estrela pequena.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { supernova as S } from './supernova';

gsap.registerPlugin(ScrollTrigger);

const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

export function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

// Estado do shader calculado a partir do progresso de cada cena (assim o scroll para trás funciona).
function computeState(p) {
  if (p.hero < 0.96) {
    const e1 = smooth(0, 0.45, p.hero);
    const e2 = Math.pow(smooth(0.4, 0.96, p.hero), 2.2);
    S.r = lerp(lerp(0.16, 0.34, e1), 2.2, e2);
    S.cx = lerp(lerp(0.82, 0.74, e1), 0.5, e2);
    S.cy = lerp(lerp(0.86, 0.74, e1), 0.5, e2);
    S.flash = smooth(0.8, 0.96, p.hero);
    S.dim = 1;
  } else {
    S.flash = 1 - smooth(0, 0.22, p.about);
    S.cx = lerp(0.5, 0.15, p.projects);
    S.cy = -0.35 + 0.2 * p.about;
    S.r = 1.05 + 0.15 * p.about;
    S.dim = lerp(0.62, 0.5, p.projects);
  }
  const collapse = smooth(0, 1, p.contact);
  if (collapse > 0) {
    S.cx = lerp(S.cx, 0.5, collapse);
    S.cy = lerp(S.cy, 0.5, collapse);
    S.r = lerp(S.r, 0.09, collapse);
    S.dim = lerp(S.dim, 1, collapse);
  }
}

export function setupScenes() {
  if (prefersReducedMotion()) {
    Object.assign(S, { cx: 0.82, cy: 0.86, r: 0.3, flash: 0, dim: 0.75 });
    return () => {};
  }

  const progress = { hero: 0, about: 0, projects: 0, contact: 0 };
  const follow = (key) => (self) => {
    progress[key] = self.progress;
    computeState(progress);
  };

  const ctx = gsap.context(() => {
    const chars = gsap.utils.toArray('[data-char]');
    gsap.from(chars, { y: (_, el) => el.offsetHeight * 1.1, duration: 1.2, ease: 'expo.out', stagger: 0.035, delay: 0.2 });

    gsap.timeline({ scrollTrigger: { trigger: '#top', start: 'top top', end: '+=160%', scrub: 1, pin: true, pinSpacing: false, onUpdate: follow('hero') } })
      .to(chars, {
        yPercent: () => gsap.utils.random(-60, 40),
        xPercent: () => gsap.utils.random(-80, 80),
        rotate: () => gsap.utils.random(-40, 40),
        opacity: 0,
        filter: 'blur(14px)',
        stagger: { each: 0.012, from: 'end' },
        ease: 'power2.in',
        duration: 0.5,
      }, 0.25)
      .to('[data-hero-fade]', { opacity: 0, y: -20, duration: 0.25 }, 0.2)
      .to('[data-hero-readout]', { opacity: 0, duration: 0.1 }, 0.9)
      .to({}, { duration: 0.1 }, 0.9);

    ScrollTrigger.create({ trigger: '#about', start: 'top bottom', end: 'bottom top', onUpdate: follow('about') });

    gsap.utils.toArray('[data-words]').forEach((block) => {
      gsap.from(block.querySelectorAll('[data-word]'), { yPercent: 105, stagger: 0.04, ease: 'power3.out', duration: 0.9, scrollTrigger: { trigger: block, start: 'top 75%' } });
    });
    gsap.utils.toArray('[data-reveal]').forEach((el) => {
      gsap.from(el, { y: 40, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%' } });
    });

    const track = document.querySelector('#projects-track');
    const counter = document.querySelector('#projects-count');
    const total = track ? track.children.length : 0;
    const distance = () => (track ? Math.max(0, track.scrollWidth - window.innerWidth) : 0);
    if (track) {
      gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: '#projects',
          start: 'top top',
          end: () => `+=${distance() + window.innerHeight * 0.3}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            progress.projects = self.progress;
            computeState(progress);
            if (counter) {
              const index = Math.min(total - 1, Math.floor(self.progress * total)) + 1;
              counter.textContent = `${String(index).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
            }
          },
        },
      });
    }

    ScrollTrigger.create({ trigger: '#contact', start: 'top bottom', end: 'center center', onUpdate: follow('contact') });
    gsap.from('[data-contact-title]', { scale: 0.85, opacity: 0, filter: 'blur(10px)', duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '#contact', start: 'top 55%' } });

    computeState(progress);
  });

  const refresh = () => ScrollTrigger.refresh();
  window.addEventListener('load', refresh);
  document.fonts?.ready.then(refresh);

  return () => {
    window.removeEventListener('load', refresh);
    ctx.revert();
  };
}

export function refreshScenes() {
  ScrollTrigger.refresh();
}
