import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion, reportProgress } from '../lib/scenes';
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
      const ny =MAIN_Y[(i + 1) % MAIN_Y.length];
      points.push({ x: x + STEP * 0.36, y: y + (ny - y) * 0.36 + (i % 2 ? 70 : -70), main: false });
      points.push({ x: x + STEP * 0.68, y: y + (ny - y) * 0.68 + (i % 2 ? -40 : 46), main: false });
    }
  }
  const cumulative = [0];
  for (let i = 1; i < points.length; i++) {
    cumulative.push(cumulative[i - 1] + Math.hypot(points[i].x - points[i - 1].x, points[i].y - points[i - 1].y));
  }
  const width = MARGIN * 2 + (count - 1) * STEP;
  // Poeira de estrelas de fundo, sempre igual (pseudoaleatório com semente fixa).
  let seed = 7;
  const random = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
  const dust = Array.from({ length: Math.round(width / 9) }, () => ({ x: random() * width, y: random() * HEIGHT, r: 0.6 + random() * 1.4, o: 0.2 + random() * 0.6 }));
  const d = points.map((p, i) => `${i ? 'L' : 'M'}${p.x} ${p.y}`).join(' ');
  return { points, mainIndex, cumulative, total: cumulative[cumulative.length - 1], width, dust, d };
}

export default function ProjectConstellation({ projects, lang, labels, email }) {
  const count = projects.length;
  const geo = useMemo(() => buildGeometry(count), [count]);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  const skyRef = useRef(null);
  const layerRef = useRef(null);
  const lineRef = useRef(null);
  const triggerRef = useRef(null);
  const reduced = useRef(false);

  useEffect(() => {
    reduced.current = prefersReducedMotion();
    const sky = skyRef.current;
    const layer = layerRef.current;
    const line = lineRef.current;

    // Posição da câmara para um índice fracionário s (0 → count-1).
    const place = (s) => {
      const scale = sky.clientHeight / HEIGHT;
      layer.style.width = `${geo.width * scale}px`;
      const i = Math.min(count - 2, Math.max(0, Math.floor(s)));
      const f = count > 1 ? s - i : 0;
      const a = geo.points[geo.mainIndex[i]];
      const b = geo.points[geo.mainIndex[Math.min(count - 1, i + 1)]];
      const camX = a.x + (b.x - a.x) * f;
      const anchor = sky.clientWidth < 768 ? 0.5 : 0.3;
      const offset = reduced.current ? 0 : sky.clientWidth * anchor - camX * scale;
      if (reduced.current) layer.style.width = '100%';
      layer.style.transform = `translate3d(${offset}px,0,0)`;
      const la = geo.cumulative[geo.mainIndex[i]];
      const lb = geo.cumulative[geo.mainIndex[Math.min(count - 1, i + 1)]];
      const drawn = reduced.current ? geo.total : la + (lb - la) * f;
      line.style.strokeDasharray = `${geo.total}`;
      line.style.strokeDashoffset = `${geo.total - drawn}`;
      const index = Math.round(s);
      if (index !== activeRef.current) {
        activeRef.current = index;
        setActive(index);
      }
    };

    if (reduced.current) {
      place(0);
      return undefined;
    }

    const trigger = ScrollTrigger.create({
      trigger: '#projects',
      start: 'top top',
      end: () => `+=${(count - 1) * window.innerHeight * 0.9}`,
      pin: true,
      scrub: 0.8,
      invalidateOnRefresh: true,
      // Encaixa em cada estrela.
      snap: count > 1 ? { snapTo: 1 / (count - 1), duration: { min: 0.2, max: 0.6 }, ease: 'power2.inOut' } : false,
      onUpdate: (self) => {
        place(self.progress * (count - 1));
        reportProgress('projects', self.progress);
      },
      onRefresh: (self) => place(self.progress * (count - 1)),
    });
    triggerRef.current = trigger;
    place(0);

    // As competências podem pedir para ir a um projeto (evento 'goto-project' com o índice).
    const onGoto = (event) => {
      const index = event.detail;
      const top = trigger.start + (trigger.end - trigger.start) * (count > 1 ? index / (count - 1) : 0);
      window.scrollTo({ top, behavior: 'smooth' });
    };
    window.addEventListener('goto-project', onGoto);
    return () => {
      window.removeEventListener('goto-project', onGoto);
      trigger.kill();
    };
  }, [count, geo]);

  const goTo = (index) => {
    if (reduced.current || !triggerRef.current) {
      activeRef.current = index;
      setActive(index);
      return;
    }
    window.dispatchEvent(new CustomEvent('goto-project', { detail: index }));
  };

  const project = projects[active];
  const number = (i) => String(i + 1).padStart(2, '0');

  return (
    <div className="relative flex min-h-0 flex-1 flex-col md:block">
      <div
        ref={skyRef}
        className="relative h-[44%] min-h-[220px] overflow-hidden md:absolute md:inset-0 md:h-auto"
      >
        <svg
          ref={layerRef}
          viewBox={`0 0 ${geo.width} ${HEIGHT}`}
          preserveAspectRatio="xMinYMid meet"
          className="absolute inset-y-0 left-0 h-full will-change-transform"
          role="group"
          aria-label={labels.constellation}
        >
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
                    goTo(i);
                  }
                }}
              >
                <circle
                  cx={point.x}
                  cy={point.y}
                  r="44"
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
        </svg>
      </div>

      <div className="relative z-10 flex-1 px-5 pb-5 md:absolute md:bottom-8 md:right-8 md:top-auto md:w-[min(46vw,500px)] md:p-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            <ProjectCard
              project={project}
              index={active}
              total={count}
              lang={lang}
              labels={labels}
              email={email}
              className="max-h-[calc(56svh-2rem)] overflow-y-auto md:max-h-[62svh]"
            />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
