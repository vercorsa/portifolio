import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion, reportProgress } from '../lib/scenes';
import { scrollToTarget, startScroll, stopScroll } from '../lib/smoothScroll';
import ProjectCard from './ProjectCard';

gsap.registerPlugin(ScrollTrigger);

// Geometria da constelação, em unidades do viewBox.
const STEP = 520; // distância entre projetos
const MARGIN = 280;
const HEIGHT = 600;
const MAIN_Y = [210, 400, 175, 380, 240];

// Um caminho único: estrelas principais (projetos) com duas estrelas menores entre cada par.
function buildGeometry(count) {
  const points = [];
  const mainIndex = [];
  for (let i = 0; i < count; i++) {
    const x = MARGIN + i * STEP;
    const y = MAIN_Y[i % MAIN_Y.length];
    mainIndex.push(points.length);
    points.push({ x, y, main: true });
    if (i < count - 1) {
      const ny = MAIN_Y[(i + 1) % MAIN_Y.length];
      points.push({ x: x + STEP * 0.36, y: y + (ny - y) * 0.36 + (i % 2 ? 70 : -70), main: false });
      points.push({ x: x + STEP * 0.68, y: y + (ny - y) * 0.68 + (i % 2 ? -40 : 46), main: false });
    }
  }
  const cumulative = [0];
  for (let i = 1; i < points.length; i++) {
    cumulative.push(cumulative[i - 1] + Math.hypot(points[i].x - points[i - 1].x, points[i].y - points[i - 1].y));
  }
  const width = MARGIN * 2 + (count - 1) * STEP;
  let seed = 7;
  const random = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
  const dust = Array.from({ length: Math.round(width / 9) }, () => ({ x: random() * width, y: random() * HEIGHT, r: 0.6 + random() * 1.4, o: 0.2 + random() * 0.6 }));
  const d = points.map((p, i) => `${i ? 'L' : 'M'}${p.x} ${p.y}`).join(' ');
  return { points, mainIndex, cumulative, total: cumulative[cumulative.length - 1], width, dust, d };
}

const SWIPE = 45; // px mínimos para contar como gesto
const COOLDOWN = 650; // ms entre passos com a roda do rato

/*
  Navegação por passos com o scroll bloqueado:
  - Ao chegar ao topo da secção (a descer) ou ao voltar a ela (a subir), o scroll da página bloqueia.
  - Roda do rato, deslizar (vertical ou horizontal), arrastar com o rato, setas do teclado e botões ‹ › mudam de estrela.
  - Só se sai: depois da última estrela (continua para baixo), antes da primeira (volta para cima)
    ou com o botão "Saltar projetos" ao lado do título.
*/
export default function ProjectConstellation({ projects, lang, labels, email }) {
  const count = projects.length;
  const geo = useMemo(() => buildGeometry(count), [count]);
  const [active, setActive] = useState(0);
  const [locked, setLocked] = useState(false);
  const sectionRef = useRef(null);
  const skyRef = useRef(null);
  const layerRef = useRef(null);
  const lineRef = useRef(null);
  const cam = useRef({ s: 0 });
  const state = useRef({ active: 0, locked: false, releasing: false, last: 0, reduced: false, lockY: 0 });

  // Câmara e linha para um índice fracionário s (0 → count-1).
  const place = useCallback((s) => {
    const sky = skyRef.current;
    const layer = layerRef.current;
    const line = lineRef.current;
    if (!sky || !layer || !line) return;
    const scale = sky.clientHeight / HEIGHT;
    const clamped = Math.min(count - 1, Math.max(0, s));
    const i = Math.min(count - 2, Math.max(0, Math.floor(clamped)));
    const f = count > 1 ? clamped - i : 0;
    const a = geo.points[geo.mainIndex[i]];
    const b = geo.points[geo.mainIndex[Math.min(count - 1, i + 1)]];
    const camX = a.x + (b.x - a.x) * f;
    const anchor = sky.clientWidth < 768 ? 0.5 : 0.32;
    layer.style.width = `${geo.width * scale}px`;
    layer.style.transform = `translate3d(${sky.clientWidth * anchor - camX * scale}px,0,0)`;
    const la = geo.cumulative[geo.mainIndex[i]];
    const lb = geo.cumulative[geo.mainIndex[Math.min(count - 1, i + 1)]];
    const drawn = la + (lb - la) * f;
    line.style.strokeDasharray = `${geo.total}`;
    line.style.strokeDashoffset = `${geo.total - drawn}`;
    reportProgress('projects', count > 1 ? clamped / (count - 1) : 0);
  }, [count, geo]);

  const goTo = useCallback((index) => {
    const target = Math.min(count - 1, Math.max(0, index));
    state.current.active = target;
    setActive(target);
    gsap.to(cam.current, {
      s: target,
      duration: state.current.reduced ? 0 : 0.9,
      ease: 'power3.inOut',
      overwrite: true,
      onUpdate: () => place(cam.current.s),
    });
  }, [count, place]);

  const lock = useCallback((index) => {
    const st = state.current;
    if (st.locked || st.releasing || st.reduced) return;
    st.locked = true;
    // O resto do gesto de scroll que trouxe até aqui não deve saltar logo uma estrela.
    st.last = performance.now() + 250;
    setLocked(true);
    const section = sectionRef.current.closest('section');
    st.lockY = section.getBoundingClientRect().top + window.scrollY;
    scrollToTarget(st.lockY, { immediate: true });
    stopScroll();
    goTo(index);
  }, [goTo]);

  const release = useCallback((direction) => {
    const st = state.current;
    st.locked = false;
    st.releasing = true;
    setLocked(false);
    startScroll();
    const section = sectionRef.current.closest('section');
    const done = () => {
      setTimeout(() => {
        st.releasing = false;
      }, 250);
    };
    if (direction === 'down') {
      const next = section.nextElementSibling ?? section;
      scrollToTarget(next, { onComplete: done });
    } else {
      scrollToTarget(Math.max(0, section.offsetTop - window.innerHeight * 0.85), { onComplete: done });
    }
    // Segurança: se o scroll não chamar onComplete (ex.: sem Lenis), liberta na mesma.
    setTimeout(() => {
      st.releasing = false;
    }, 1800);
  }, []);

  const next = useCallback(() => {
    const st = state.current;
    if (st.active < count - 1) goTo(st.active + 1);
    else release('down');
  }, [count, goTo, release]);

  const prev = useCallback(() => {
    const st = state.current;
    if (st.active > 0) goTo(st.active - 1);
    else release('up');
  }, [goTo, release]);

  // Tamanho, gatilhos de bloqueio e gestos.
  useEffect(() => {
    const st = state.current;
    st.reduced = prefersReducedMotion();
    const stage = sectionRef.current;
    const section = stage.closest('section');
    const sky = skyRef.current;
    place(cam.current.s);
    const observer = new ResizeObserver(() => place(cam.current.s));
    observer.observe(sky);

    if (st.reduced) return () => observer.disconnect();

    // A descer, bloqueia quando o topo da secção chega ao topo do ecrã (primeira estrela);
    // a subir, bloqueia quando a secção volta a ocupar o ecrã inteiro (última estrela).
    // Não bloqueia em saltos (reposição do scroll ao recarregar, links, scrollTo): só com scroll "à mão".
    const settled = { ready: false };
    const readyTimer = setTimeout(() => {
      settled.ready = true;
    }, 1200);
    const canLock = (self) => settled.ready && Math.abs(self.getVelocity()) < 6000;
    const trigger = ScrollTrigger.create({
      trigger: section,
      start: 'top top',
      onEnter: (self) => canLock(self) && lock(0),
    });
    const fromBelow = ScrollTrigger.create({
      trigger: section,
      start: 'bottom bottom',
      onLeaveBack: (self) => canLock(self) && lock(count - 1),
    });

    let wheelAcc = 0;
    // Uma área com scroll próprio (o cartão do projeto) rola primeiro; só no fim/início
    // é que a roda volta a mudar de estrela.
    const canScrollInside = (target, deltaY) => {
      const box = target.closest?.('[data-own-scroll]');
      if (!box || box.scrollHeight <= box.clientHeight + 1) return false;
      if (deltaY > 0) return box.scrollTop + box.clientHeight < box.scrollHeight - 1;
      if (deltaY < 0) return box.scrollTop > 0;
      return false;
    };
    const onWheel = (event) => {
      if (!st.locked) return;
      if (canScrollInside(event.target, event.deltaY)) {
        wheelAcc = 0;
        st.last = performance.now();
        return;
      }
      event.preventDefault();
      const now = performance.now();
      wheelAcc += Math.abs(event.deltaY) > Math.abs(event.deltaX) ? event.deltaY : event.deltaX;
      if (now - st.last < COOLDOWN) {
        if (now < st.last) wheelAcc = 0;
        return;
      }
      if (wheelAcc > 30) {
        st.last = now;
        wheelAcc = 0;
        next();
      } else if (wheelAcc < -30) {
        st.last = now;
        wheelAcc = 0;
        prev();
      }
    };
    const onKey = (event) => {
      if (!st.locked) return;
      if (['ArrowDown', 'ArrowRight', 'PageDown', ' '].includes(event.key)) {
        event.preventDefault();
        next();
      } else if (['ArrowUp', 'ArrowLeft', 'PageUp'].includes(event.key)) {
        event.preventDefault();
        prev();
      }
    };
    // Toque/arrasto: horizontal move a câmara com o dedo; vertical conta como passo.
    let drag = null;
    const onPointerDown = (event) => {
      if (!st.locked) return;
      if (event.target.closest('a, button, [role="button"], article')) return;
      drag = { x: event.clientX, y: event.clientY, s: cam.current.s, id: event.pointerId };
      gsap.killTweensOf(cam.current);
    };
    const onPointerMove = (event) => {
      if (!drag || event.pointerId !== drag.id) return;
      const dx = event.clientX - drag.x;
      if (Math.abs(dx) > 6) {
        const scale = sky.clientHeight / HEIGHT;
        cam.current.s = drag.s - dx / (STEP * scale);
        place(cam.current.s);
      }
    };
    const onPointerUp = (event) => {
      if (!drag || event.pointerId !== drag.id) return;
      const dx = event.clientX - drag.x;
      const dy = event.clientY - drag.y;
      drag = null;
      if (Math.abs(dx) >= Math.abs(dy) && Math.abs(dx) > SWIPE) {
        if (dx < 0) next();
        else prev();
      } else if (Math.abs(dy) > SWIPE) {
        if (dy < 0) next();
        else prev();
      } else {
        goTo(st.active);
      }
    };
    // No telemóvel, impede o scroll da página enquanto está bloqueado.
    // Enquanto está bloqueado, a secção fica colada ao topo do ecrã. Mede-se sempre a posição atual
    // (fontes e imagens a carregar mudam a altura do que está acima).
    const realign = () => {
      if (!st.locked) return;
      const offset = section.getBoundingClientRect().top;
      if (Math.abs(offset) > 1) {
        st.lockY = window.scrollY + offset;
        window.scrollTo(0, st.lockY);
      }
    };
    const onScroll = () => realign();
    window.addEventListener('scroll', onScroll, { passive: true });
    const layoutObserver = new ResizeObserver(realign);
    layoutObserver.observe(document.body);
    // O cartão do projeto pode ter scroll próprio: aí deixa-se o dedo deslizar.
    const onTouchMove = (event) => {
      if (st.locked && !event.target.closest?.('article')) event.preventDefault();
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('keydown', onKey);
    window.addEventListener('touchmove', onTouchMove, { passive: false });
    section.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);

    // As competências podem pedir para ir a um projeto (evento 'goto-project' com o índice).
    const onGoto = (event) => {
      const index = event.detail;
      // Já dentro da constelação (scroll bloqueado): basta mudar de estrela.
      if (st.locked) {
        goTo(index);
        return;
      }
      st.releasing = true;
      scrollToTarget(section, {
        onComplete: () => {
          st.releasing = false;
          if (!st.locked) {
            st.lockY = window.scrollY;
            st.locked = true;
            setLocked(true);
            stopScroll();
          }
          goTo(index);
        },
      });
    };
    window.addEventListener('goto-project', onGoto);
    // Botão "Saltar projetos" (ao lado do título, em Projects.jsx).
    const onSkip = () => release('down');
    window.addEventListener('projects-skip', onSkip);
    // Links da navegação (#sobre, #contactos…) também libertam o bloqueio.
    // Também suspendem o bloqueio durante o percurso, para não ficar preso ao atravessar os Projetos.
    const onAnchor = (event) => {
      if (!event.target.closest?.('a[href^="#"]')) return;
      st.releasing = true;
      if (st.locked) {
        st.locked = false;
        setLocked(false);
        startScroll();
      }
      setTimeout(() => {
        st.releasing = false;
      }, 2200);
    };
    document.addEventListener('click', onAnchor, true);

    return () => {
      document.removeEventListener('click', onAnchor, true);
      window.removeEventListener('projects-skip', onSkip);
      window.removeEventListener('scroll', onScroll);
      layoutObserver.disconnect();
      observer.disconnect();
      clearTimeout(readyTimer);
      trigger.kill();
      fromBelow.kill();
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('touchmove', onTouchMove);
      section.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      window.removeEventListener('goto-project', onGoto);
      if (st.locked) startScroll();
    };
  }, [count, goTo, lock, next, place, prev, release]);

  const project = projects[active];
  const number = (i) => String(i + 1).padStart(2, '0');
  const arrowClass = 'flex size-12 items-center justify-center rounded-full border border-white/25 bg-black/30 text-xl text-foreground backdrop-blur transition hover:border-flare hover:text-flare disabled:opacity-30';

  return (
    <div
      ref={sectionRef}
      data-projects-stage
      className={`relative flex min-h-0 flex-1 flex-col ${locked ? 'touch-none' : ''}`}
    >
      <div
        ref={skyRef}
        className="relative h-[42%] min-h-[220px] cursor-grab overflow-hidden active:cursor-grabbing md:absolute md:inset-0 md:h-auto"
      >
        <svg
          ref={layerRef}
          viewBox={`0 0 ${geo.width} ${HEIGHT}`}
          preserveAspectRatio="xMinYMid meet"
          className="absolute inset-y-0 left-0 h-full will-change-transform"
          role="group"
          aria-label={labels.constellation}
        >
          <defs>
            <radialGradient id="star-glow">
              <stop
                offset="0"
                stopColor="#ffd29a"
                stopOpacity="0.9"
              />
              <stop
                offset="0.35"
                stopColor="#ff8a2a"
                stopOpacity="0.35"
              />
              <stop
                offset="1"
                stopColor="#ff8a2a"
                stopOpacity="0"
              />
            </radialGradient>
          </defs>
          {geo.dust.map((star) => (
            <circle
              key={`${star.x}-${star.y}`}
              cx={star.x}
              cy={star.y}
              r={star.r}
              fill="#fff"
              opacity={star.o}
            />
          ))}
          <path
            d={geo.d}
            fill="none"
            stroke="#ffffff26"
            strokeWidth="1.2"
            strokeDasharray="3 7"
          />
          <path
            ref={lineRef}
            d={geo.d}
            fill="none"
            stroke="var(--flare)"
            strokeWidth="2"
            strokeLinecap="round"
            style={{ filter: 'drop-shadow(0 0 6px #ffb36baa)' }}
          />
          {geo.points.filter((point) => !point.main).map((point) => (
            <circle
              key={`${point.x}-${point.y}`}
              cx={point.x}
              cy={point.y}
              r="3"
              fill="#fff"
              opacity="0.7"
            />
          ))}
          {geo.mainIndex.map((pointIndex, i) => {
            const point = geo.points[pointIndex];
            const isActive = i === active;
            const visited = i <= active;
            const name = projects[i][lang].name;
            const below = point.y < HEIGHT / 2;
            return (
              <g
                key={projects[i].id}
                role="button"
                tabIndex={0}
                aria-label={`${number(i)}: ${name}`}
                aria-current={isActive ? 'step' : undefined}
                className="cursor-pointer outline-none"
                onClick={() => goTo(i)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    event.stopPropagation();
                    goTo(i);
                  }
                }}
              >
                <circle
                  cx={point.x}
                  cy={point.y}
                  r="48"
                  fill="transparent"
                />
                <circle
                  cx={point.x}
                  cy={point.y}
                  r={isActive ? 34 : 20}
                  fill="url(#star-glow)"
                  style={{ transition: 'r .5s' }}
                />
                <circle
                  cx={point.x}
                  cy={point.y}
                  r={isActive ? 8 : 5.5}
                  fill={visited ? '#fff' : '#ffffff88'}
                  style={{ transition: 'r .5s, fill .5s' }}
                />
                <text
                  x={point.x}
                  y={point.y + (below ? 70 : -56)}
                  textAnchor="middle"
                  fill={isActive ? 'var(--flare)' : '#b8a8b4'}
                  style={{ font: '500 22px var(--font-mono)', letterSpacing: '.08em', transition: 'fill .4s' }}
                >
                  {number(i)}
                </text>
                <text
                  x={point.x}
                  y={point.y + (below ? 100 : -86)}
                  textAnchor="middle"
                  fill={isActive ? '#f6eee9' : '#b8a8b4aa'}
                  style={{ font: '700 26px var(--font-display)', transition: 'fill .4s' }}
                >
                  {name.length > 30 ? `${name.slice(0, 28)}…` : name}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Setas e indicador de posição. */}
        <div className="absolute inset-x-0 bottom-3 z-10 flex items-center justify-center gap-4 md:bottom-8 md:left-8 md:right-auto md:justify-start">
          <button
            type="button"
            onClick={prev}
            aria-label={labels.prev}
            className={arrowClass}
          >
            ‹
          </button>
          <span
            className="font-mono text-[13px] tabular-nums text-muted"
            aria-live="polite"
          >
            {number(active)} / {number(count - 1)}
          </span>
          <button
            type="button"
            onClick={next}
            aria-label={labels.next}
            className={arrowClass}
          >
            ›
          </button>
        </div>
      </div>

      <div className="relative z-10 min-h-0 flex-1 px-5 pb-4 pt-3 md:absolute md:bottom-8 md:right-8 md:top-16 md:flex md:w-[min(44vw,480px)] md:flex-col md:justify-end md:p-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="h-full md:h-auto"
          >
            <ProjectCard
              project={project}
              index={active}
              total={count}
              lang={lang}
              labels={labels}
              email={email}
              className="max-h-full overflow-y-auto overscroll-contain md:max-h-[64svh]"
            />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
