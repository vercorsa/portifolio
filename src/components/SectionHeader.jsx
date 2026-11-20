// Rótulo numerado + título grande. O id do h2 serve ao aria-labelledby da secção.
export default function SectionHeader({ id, eyebrow, title, className = '' }) {
  return (
    <div className={className}>
      <span className="label">{eyebrow}</span>
      <h2
        id={id}
        className="mt-3 font-display text-[clamp(28px,7vw,96px)] font-extrabold leading-[0.95] tracking-[-0.03em]"
      >
        {title}
      </h2>
    </div>
  );
}
