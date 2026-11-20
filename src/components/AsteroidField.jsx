import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { skills } from '../data/skills';
import { skillUsage, extraUsageNames } from '../data/skillUsage';
import { projects } from '../data/projects';
import { prefersReducedMotion } from '../lib/scenes';
import CloseIcon from './icons/CloseIcon';

const text = (value, lang) => (typeof value === 'string' ? value : value[lang]);
const ZOOM = 2.4;

// Forma irregular de um asteroide (sempre igual para a mesma semente).
function rockShape(seed) {
  let s = seed * 9973 + 17;
  const random = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  const points = Array.from({ length: 12 }, (_, i) => {
    const a = (i / 12) * Math.PI * 2;
    const r = 50 * (0.74 + random() * 0.26);
    return `${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r).toFixed(1)}`;
  });
  const craters = Array.from({ length: 3 }, () => ({ x: (random() - 0.5) * 50, y: (random() - 0.5) * 50, r: 5 + random() * 8 }));
  return { points: points.join(' '), craters };
}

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
  })).map((item, index) => ({ ...item, index, shape: rockShape(index + 1) })), [lang]);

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
      const size = Math.max(44, (34 + item.uses.length * 9) * k);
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
      if (nodes.current[i]) nodes.current[i].style.width = `${b.size}px`;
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
      const dt = Math.min(0.05, (now - last) / 1000);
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
        const rock = node?.firstChild;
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
                  <svg
                    viewBox="-60 -60 120 120"
                    className="w-full overflow-visible transition-[filter] duration-300 group-hover:drop-shadow-[0_0_14px_#ff8a2a] group-focus-visible:drop-shadow-[0_0_14px_#ffd29a]"
                    aria-hidden="true"
                  >
                    <polygon
                      points={item.shape.points}
                      fill="url(#rock-fill)"
                      stroke="url(#rock-rim)"
                      strokeWidth="3"
                    />
                    {item.shape.craters.map((c) => (
                      <circle
                        key={`${c.x}-${c.y}`}
                        cx={c.x}
                        cy={c.y}
                        r={c.r}
                        fill="#0000004d"
                        stroke="#ffffff1a"
                        strokeWidth="1.5"
                      />
                    ))}
                  </svg>
                  <span className="label mt-1 w-[92px] text-center !leading-tight !text-[10px] !text-foreground/85 group-hover:!text-flare sm:w-[120px] sm:!text-[11px]">
                    {item.name}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <svg
        width="0"
        height="0"
        aria-hidden="true"
        className="absolute"
      >
        <defs>
          <radialGradient
            id="rock-fill"
            cx="35%"
            cy="30%"
            r="80%"
          >
            <stop
              offset="0"
              stopColor="#8a7378"
            />
            <stop
              offset="0.55"
              stopColor="#4a3740"
            />
            <stop
              offset="1"
              stopColor="#1d1218"
            />
          </radialGradient>
          <linearGradient
            id="rock-rim"
            x1="1"
            y1="1"
            x2="0"
            y2="0"
          >
            <stop
              offset="0"
              stopColor="#ff8a2a"
            />
            <stop
              offset="0.5"
              stopColor="#ff8a2a00"
            />
          </linearGradient>
        </defs>
      </svg>

      <AnimatePresence>
        {current && (
          <motion.div
            id="asteroid-panel"
            role="region"
            aria-labelledby="asteroid-title"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 30 }}
            transition={{ duration: 0.35, ease: 'easeOut', delay: 0.15 }}
            className="glass absolute inset-x-4 bottom-4 z-10 max-h-[52%] overflow-y-auto border border-border p-6 md:inset-x-auto md:bottom-auto md:right-8 md:top-1/2 md:max-h-[80%] md:w-[min(40vw,400px)] md:-translate-y-1/2"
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
              className="mt-2 font-display text-[clamp(28px,3vw,40px)] font-extrabold leading-tight tracking-[-0.02em] outline-none"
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
