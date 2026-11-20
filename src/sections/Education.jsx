import useLanguage from '../hooks/useLanguage';
import { education } from '../data/education';
import { ui } from '../data/ui';
import SectionHeader from '../components/SectionHeader';

export default function Education() {
  const { lang } = useLanguage();
  const t = ui[lang];

  return (
    <section
      id="education"
      aria-labelledby="education-title"
      className="relative px-5 py-[14vh] sm:px-8"
    >
      <SectionHeader
        id="education-title"
        eyebrow={t.sections.education.eyebrow}
        title={t.sections.education.title}
        className="mb-[6vh]"
      />
      <ul className="border-b border-border">
        {education.map((item) => {
          const content = item[lang];
          return (
            <li
              key={item.id}
              data-reveal
              className="grid grid-cols-1 gap-2 border-t border-border py-6 sm:grid-cols-[1fr_1.1fr] sm:gap-8"
            >
              <div>
                {content.period && <p className="label mb-2">{content.period}</p>}
                <h3 className="font-display text-[clamp(22px,2.6vw,32px)] font-bold leading-tight tracking-[-0.015em]">{content.title}</h3>
              </div>
              <div>
                <p className="m-0 text-foreground">{content.school}</p>
                {content.description && <p className="mt-2 text-muted">{content.description}</p>}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
