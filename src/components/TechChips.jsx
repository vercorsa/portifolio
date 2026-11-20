// Lista de tecnologias em etiquetas mono.
export default function TechChips({ items, label }) {
  return (
    <ul
      aria-label={label}
      className="flex flex-wrap gap-1.5"
    >
      {items.map((item) => (
        <li
          key={item}
          className="border border-border px-2 py-1 font-mono text-[11px] text-muted"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
