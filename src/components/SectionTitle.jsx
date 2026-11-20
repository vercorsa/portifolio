export default function SectionTitle({ id, eyebrow, title, description }) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-sm font-semibold uppercase tracking-wider text-accent">{eyebrow}</span>
      <h2
        id={id}
        className="text-3xl font-semibold leading-tight sm:text-4xl"
      >
        {title}
      </h2>
      {description && (
        <p className="max-w-2xl text-muted">{description}</p>
      )}
    </div>
  );
}
