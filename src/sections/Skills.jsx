import useLanguage from '../hooks/useLanguage';
import { skills } from '../data/skills';
import { ui } from '../data/ui';
import SectionHeader from '../components/SectionHeader';

// Os nomes podem ser texto simples ou { pt, en }.
const text = (value, lang) => (typeof value === 'string' ? value : value[lang]);

export default function Skills() {
  const { lang } = useLanguage();
  const t = ui[lang];

  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="relative px-5 py-[18vh] sm:px-8"
    >
      <SectionHeader
        id="skills-title"
        eyebrow={t.sections.skills.eyebrow}
        title={t.sections.skills.title}
        className="mb-[6vh]"
      />
      <div className="border-b border-border">
        {skills.map((group) => (
          <div
            key={group.id}
            data-reveal
            className="grid grid-cols-1 items-baseline gap-2 border-t border-border py-5 sm:grid-cols-[160px_1fr] sm:gap-5"
          >
            <h3 className="label m-0">{group[lang]}</h3>
            <ul className="flex flex-wrap gap-x-7 gap-y-1 font-display text-[clamp(22px,3vw,38px)] font-bold leading-tight tracking-[-0.015em]">
              {group.items.map((item) => (
                <li
                  key={text(item.name, lang)}
                  className="transition-colors hover:text-flare"
                >
                  {text(item.name, lang)}
                  {item.level && (
                    <small className="ml-1.5 align-super font-mono text-[11px] font-medium tracking-[0.08em] text-muted">{text(item.level, lang)}</small>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
