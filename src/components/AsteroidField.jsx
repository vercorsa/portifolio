import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { skills } from '../data/skills';
import { skillUsage, extraUsageNames } from '../data/skillUsage';
import { projects } from '../data/projects';
import { prefersReducedMotion } from '../lib/scenes';
import { asteroidTexture } from '../lib/asteroidTexture';
import CloseIcon from './icons/CloseIcon';

const text = (value, lang) => (typeof value === 'string' ? value : value[lang]);
const ZOOM = 2.4;
// Velocidades da tempestade; o botão no canto inferior direito avança para a seguinte a cada clique.
const SPEEDS = [1, 2, 4, 6, 8];

export default function AsteroidField({ lang, t }) {
  const items = useMemo(() => skills.flatMap((group) => group.items.map((item) => {
    const key = text(item.name, 'pt');
    return {
      key,
      name: text(item.name, lang),
      group: group[lang],
      level: item.level ? text(item.level, lang) : null,
      uses: skillUsage[key] ?? [],
    };
  })).map((item, index) => ({ ...item, index })), [lang]);

  const stageRef = useRef(null);
  const layerRef = useRef(null);
  const canvasRef = useRef(null);
  const nodes = useRef([]);
  const bodies = useRef([]);
  const hovered = useRef(-1);
  const zoomed = useRef(false);
  const returnFocus = useRef(null);
  const headingRef = useRef(null);
  const [selected, setSelected] = useState(null);
  const [speedIndex, setSpeedIndex] = useState(0);
  const speed = useRef(1);
  const rocks = useRef([]);
  const [textures, setTextures] = useState([]);

  // Texturas geradas uma vez, depois da primeira pintura (para não atrasar a abertura da página).
  useEffect(() => {
    const count = items.length;
    const run = () => setTextures(Array.from({ length: count }, (_, i) => asteroidTexture(i + 1)));
    const id = window.requestIdleCallback ? window.requestIdleCallback(run, { timeout: 1500 }) : window.setTimeout(run, 300);
    return () => (window.cancelIdleCallback ? window.cancelIdleCallback(id) : window.clearTimeout(id));
  }, [items.length]);

  // Posições iniciais numa grelha com variação, e velocidades da "tempestade" (todas para a direita e para baixo).
  const layout = useCallback(() => {
    const stage = stageRef.current;
    const w = stage.clientWidth;
    const h = stage.clientHeight;
    const k = Math.min(1, Math.max(0.6, w / 1100));
    const cols = w < 640 ? 4 : w < 1024 ? 5 : 7;
    const rows = Math.ceil(items.length / cols);
    bodies.current = items.map((item, i) => {
      const col = i % cols;
      const row = Math.floor(i / cols);
      const jitter = (n) => (((i * 7919 + n * 104729) % 1000) / 1000 - 0.5);
      // Nunca abaixo de 44 px: é a área mínima confortável para tocar com o dedo.
      const size = Math.max(44, (42 + item.uses.length * 12) * k);
      return {
        x: ((col + 0.5 + jitter(1) * 0.5) / cols) * w,
        y: ((row + 0.5 + jitter(2) * 0.45) / rows) * h,
        vx: 9 + jitter(3) * 4,
        vy: 3.5 + jitter(4) * 3,
        rot: jitter(5) * 360,
        vr: jitter(6) * 10,
        size,
      };
    });
    // O tamanho de cada botão depende da largura do palco: aplica-se aqui, fora do render.
    bodies.current.forEach((b, i) => {
      const node = nodes.current[i];
      if (node) {
        node.style.width = `${b.size}px`;
        node.style.setProperty('--rock', `${b.size}px`);
      }
    });
  }, [items]);

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const reduced = prefersReducedMotion();
    let debris = [];
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = stage.clientWidth * dpr;
      canvas.height = stage.clientHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      debris = Array.from({ length: Math.round(stage.clientWidth / 9) }, () => ({ x: Math.random() * stage.clientWidth, y: Math.random() * stage.clientHeight, s: 20 + Math.random() * 60, l: 4 + Math.random() * 14, o: 0.15 + Math.random() * 0.45 }));
      layout();
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(stage);

    let last = performance.now();
    let frame = 0;
    const tick = (now) => {
      // A velocidade escolhida multiplica o tempo de cada frame (asteroides, rotação e poeira).
      const dt = Math.min(0.05, (now - last) / 1000) * speed.current;
      last = now;
      const w = stage.clientWidth;
      const h = stage.clientHeight;
      ctx.clearRect(0, 0, w, h);
      ctx.lineCap = 'round';
      debris.forEach((p) => {
        if (!reduced && !zoomed.current) {
          p.x += p.s * dt;
          p.y += p.s * 0.4 * dt;
          if (p.x > w + 20) p.x = -20;
          if (p.y > h + 20) p.y = -20;
        }
        ctx.strokeStyle = `rgba(255,210,154,${p.o})`;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x - p.l, p.y - p.l * 0.4);
        ctx.stroke();
      });
      bodies.current.forEach((b, i) => {
        if (!reduced && !zoomed.current && hovered.current !== i) {
          b.x += b.vx * dt;
          b.y += b.vy * dt;
          b.rot += b.vr * dt;
          const m = b.size;
          if (b.x > w + m) b.x = -m;
          if (b.y > h + m) b.y = -m;
        }
        const node = nodes.current[i];
        if (node) node.style.transform = `translate3d(${b.x - b.size / 2}px, ${b.y - b.size / 2}px, 0)`;
        const rock = rocks.current[i];
        if (rock) rock.style.transform = `rotate(${b.rot}deg)`;
      });
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [layout]);

  // Zoom: a câmara (camada) aproxima-se do asteroide escolhido.
  useEffect(() => {
    const stage = stageRef.current;
    const layer = layerRef.current;
    if (selected === null) {
      zoomed.current = false;
      layer.style.transform = 'translate(0,0) scale(1)';
      return undefined;
    }
    zoomed.current = true;
    const b = bodies.current[selected];
    const wide = stage.clientWidth >= 768;
    const cx = stage.clientWidth * (wide ? 0.32 : 0.5);
    const cy = stage.clientHeight * (wide ? 0.5 : 0.28);
    layer.style.transform = `translate(${cx - b.x * ZOOM}px, ${cy - b.y * ZOOM}px) scale(${ZOOM})`;
    headingRef.current?.focus();
    const onKey = (event) => {
      if (event.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected]);

  const close = () => {
    setSelected(null);
    returnFocus.current?.focus();
  };

  const usageName = (id) => {
    const project = projects.find((p) => p.id === id);
    if (project) return project[lang].name;
    return extraUsageNames[id]?.[lang] ?? id;
  };

  const goToProject = (id) => {
    const index = projects.findIndex((p) => p.id === id);
    if (index < 0) return;
    setSelected(null);
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => window.dispatchEvent(new CustomEvent('goto-project', { detail: index })), 700);
  };

  const current = selected !== null ? items[selected] : null;

  return (
    <div
      ref={stageRef}
      className="relative h-[86svh] min-h-[540px] overflow-hidden border-y border-border md:h-[78svh]"
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 size-full"
      />
      <div
        ref={layerRef}
        className="absolute inset-0 origin-top-left transition-transform duration-700 ease-[cubic-bezier(.7,0,.2,1)] motion-reduce:transition-none"
      >
        <ul aria-label={t.sections.skills.title}>
          {items.map((item, i) => {
            const isSelected = selected === i;
            const dimmed = selected !== null && !isSelected;
            return (
              <li key={item.key}>
                <button
                  ref={(el) => {
                    nodes.current[i] = el;
                  }}
                  type="button"
                  onPointerEnter={() => {
                    hovered.current = i;
                  }}
                  onPointerLeave={() => {
                    hovered.current = -1;
                  }}
                  onFocus={() => {
                    hovered.current = i;
                  }}
                  onBlur={() => {
                    hovered.current = -1;
                  }}
                  onClick={(event) => {
                    returnFocus.current = event.currentTarget;
                    setSelected(isSelected ? null : i);
                  }}
                  aria-expanded={isSelected}
                  aria-controls="asteroid-panel"
                  className={`group absolute left-0 top-0 flex flex-col items-center transition-opacity duration-500 ${dimmed ? 'opacity-20' : 'opacity-100'}`}
                >
                  {/* Cauda: rasto de poeira no sentido contrário ao movimento da tempestade. */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-1/2 top-[calc(var(--rock)/2)] h-[calc(var(--rock)*0.42)] w-[calc(var(--rock)*2.6)] origin-right -translate-y-1/2 rotate-[21deg] rounded-full bg-[linear-gradient(90deg,transparent,rgba(255,138,42,0.08)_35%,rgba(255,200,140,0.5))] blur-[5px] transition-opacity duration-500 group-hover:opacity-100 motion-reduce:hidden"
                  />
                  <span className="relative block aspect-square w-full">
                    <span
                      aria-hidden="true"
                      className={`absolute -inset-[18%] rounded-full bg-[radial-gradient(circle,rgba(255,138,42,0.35),transparent_65%)] transition-opacity duration-300 ${isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100'}`}
                    />
                    {textures[i] ? (
                      <img
                        ref={(el) => {
                          rocks.current[i] = el;
                        }}
                        src={textures[i]}
                        alt=""
                        draggable="false"
                        className="relative block size-full select-none drop-shadow-[0_6px_10px_rgba(0,0,0,0.6)]"
                      />
                    ) : (
                      <span className="relative block size-full rounded-full bg-[radial-gradient(circle_at_35%_30%,#6a5559,#241619_70%)]" />
                    )}
                    {isSelected && (
                      <span
                        aria-hidden="true"
                        className="absolute -inset-[14%] animate-[spin_12s_linear_infinite] rounded-full border border-dashed border-flare/70"
                      />
                    )}
                  </span>
                  <span className="label mt-1.5 w-max max-w-[96px] rounded-full bg-black/45 px-2 py-0.5 text-center !leading-tight !text-[10px] !text-foreground/90 backdrop-blur-sm transition-colors group-hover:!text-flare sm:max-w-[132px] sm:!text-[11px]">
                    {item.name}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Controlo de velocidade: cada clique passa para a velocidade seguinte (1× → 8×, depois volta a 1×). */}
      <button
        type="button"
        onClick={() => {
          const next = (speedIndex + 1) % SPEEDS.length;
          speed.current = SPEEDS[next];
          setSpeedIndex(next);
        }}
        aria-label={`${t.skillSpeed}: ${SPEEDS[speedIndex]}×. ${t.skillSpeedNext}`}
        className={`glass absolute bottom-4 right-4 z-20 flex min-h-11 items-center gap-3 rounded-full border border-border py-1.5 pl-4 pr-1.5 transition-opacity motion-reduce:hidden sm:bottom-6 sm:right-8 ${selected !== null ? 'pointer-events-none opacity-0' : 'opacity-100'}`}
      >
        <span className="label">{t.skillSpeed}</span>
        <span
          aria-hidden="true"
          className="flex items-end gap-[3px]"
        >
          {SPEEDS.map((value, i) => (
            <span
              key={value}
              className={`w-[3px] rounded-full transition-colors duration-300 ${i <= speedIndex ? 'bg-flare' : 'bg-white/20'}`}
              style={{ height: `${6 + i * 3}px` }}
            />
          ))}
        </span>
        <span className="flex size-9 items-center justify-center rounded-full bg-foreground font-mono text-[13px] font-medium tabular-nums text-background">
          {SPEEDS[speedIndex]}×
        </span>
      </button>

      <AnimatePresence>
        {current && (
          <motion.div
            id="asteroid-panel"
            data-lenis-prevent
            role="region"
            aria-labelledby="asteroid-title"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 30 }}
            transition={{ duration: 0.35, ease: 'easeOut', delay: 0.15 }}
            className="glass absolute inset-x-4 bottom-4 z-10 max-h-[52%] overflow-y-auto border border-border p-6 md:inset-x-auto md:bottom-auto md:right-8 md:top-1/2 md:max-h-[80%] overscroll-contain md:w-[min(40vw,400px)] md:-translate-y-1/2"
          >
            <div className="flex items-start justify-between gap-4">
              <span className="label">{current.group}</span>
              <button
                type="button"
                onClick={close}
                aria-label={t.skillClose}
                className="-mr-2 -mt-2 flex size-11 items-center justify-center text-muted hover:text-foreground"
              >
                <CloseIcon />
              </button>
            </div>
            <h3
              id="asteroid-title"
              ref={headingRef}
              tabIndex={-1}
              className="mt-2 font-display text-[clamp(28px,3vw,40px)] font-extrabold leading-tight tracking-[-0.02em] outline-none focus-visible:outline-none"
            >
              {current.name}
              {current.level && <small className="ml-2 align-middle font-mono text-xs font-medium text-muted">{current.level}</small>}
            </h3>
            <p className="label mb-3 mt-5">{t.skillUsedIn}</p>
            <ul className="flex flex-col gap-2">
              {current.uses.map((id) => {
                const isProject = projects.some((p) => p.id === id);
                return (
                  <li
                    key={id}
                    className="border-t border-border pt-2"
                  >
                    {isProject ? (
                      <button
                        type="button"
                        onClick={() => goToProject(id)}
                        className="flex min-h-11 w-full items-center justify-between gap-3 text-left font-semibold text-foreground hover:text-flare"
                      >
                        <span>{usageName(id)}</span>
                        <span
                          className="label shrink-0"
                          aria-hidden="true"
                        >
                          ↗
                        </span>
                        <span className="sr-only">: {t.skillGoProject}</span>
                      </button>
                    ) : (
                      <span className="flex min-h-11 items-center text-[#e2d0cb]">{usageName(id)}</span>
                    )}
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
