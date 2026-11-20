import { Chip } from '@heroui/react';

export default function TechChips({ items, label }) {
  return (
    <ul
      aria-label={label}
      className="flex flex-wrap gap-2"
    >
      {items.map((item) => (
        <li key={item}>
          <Chip
            size="sm"
            variant="soft"
            color="default"
          >
            {item}
          </Chip>
        </li>
      ))}
    </ul>
  );
}
