import useLanguage from '../hooks/useLanguage';
import { experience } from '../data/experience';
import { ui } from '../data/ui';
import SectionHeader from '../components/SectionHeader';
import TechChips from '../components/TechChips';

export default function Experience() {
  const { lang } = useLanguage();
  const t = ui[lang];

  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="relative px-5 py-[14vh] sm:px-8"
    >
      <SectionHeader
        id="experience-title"
        eyebrow={t.sections.experience.eyebrow}
        title={t.sections.experience.title}
        className="mb-[6vh]"
      />
      <ul>
        {experience.map((job) => {
          const content = job[lang];
          return (
            <li
              key={job.id}
              data-reveal
              className="glass grid grid-cols-1 gap-6 border border-border p-6 sm:p-8 lg:grid-cols-[1fr_1.2fr]"
            >
              <div>
                <p className="label">{content.period} · {content.place}</p>
                <h3 className="mt-3 font-display text-[clamp(22px,3vw,40px)] font-extrabold leading-tight tracking-[-0.02em]">{job.company}</h3>
                <p className="mt-2 text-muted">{content.role}</p>
              </div>
              <div className="flex flex-col gap-5">
                <p className="m-0 text-[#e2d0cb]">{content.summary}</p>
                <TechChips
                  items={job.tech}
                  label={t.techLabel}
                />
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
