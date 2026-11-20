import useLanguage from '../hooks/useLanguage';
import { profile } from '../data/profile';
import { ui } from '../data/ui';
import Section from '../components/Section';

export default function About() {
  const { lang } = useLanguage();
  const t = ui[lang].sections.about;

  return (
    <Section
      id="about"
      eyebrow={t.eyebrow}
      title={t.title}
    >
      <div className="flex max-w-3xl flex-col gap-4 border-l-2 border-accent pl-5 text-base leading-relaxed text-muted sm:text-lg">
        {profile[lang].about.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </Section>
  );
}
