// Rótulo numerado + título grande. O id do h2 serve ao aria-labelledby da secção.
// data-section-head / data-head-title: entrada animada em scenes.js (rótulo desliza, título sobe de uma máscara).
export default function SectionHeader({ id, eyebrow, title, className = '' }) {
  return (
    <div
      data-section-head
      className={className}
    >
      <span
        data-head-label
        className="label inline-block"
      >
        {eyebrow}
      </span>
      <h2
        id={id}
        className="mt-3 overflow-hidden pb-[0.08em] font-display text-[clamp(28px,7vw,96px)] font-extrabold leading-[0.95] tracking-[-0.03em]"
      >
        <span
          data-head-title
          className="inline-block"
        >
          {title}
        </span>
      </h2>
    </div>
  );
}
