import useLanguage from '../hooks/useLanguage';
import { ui } from '../data/ui';
import SectionHeader from '../components/SectionHeader';
import AsteroidField from '../components/AsteroidField';

// Tempestade de asteroides: cada tecnologia é um asteroide; ao tocar, a câmara aproxima-se
// e abre a lista de projetos onde foi usada.
export default function Skills() {
  const { lang } = useLanguage();
  const t = ui[lang];

  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="relative py-[14vh]"
    >
      <div className="mb-[4vh] flex flex-wrap items-end justify-between gap-4 px-5 sm:px-8">
        <SectionHeader
          id="skills-title"
          eyebrow={t.sections.skills.eyebrow}
          title={t.sections.skills.title}
        />
        <p className="m-0 max-w-[40ch] text-muted">{t.skillsHint}</p>
      </div>
      <AsteroidField
        lang={lang}
        t={t}
      />
    </section>
  );
}
