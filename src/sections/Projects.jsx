import useLanguage from '../hooks/useLanguage';
import { projects } from '../data/projects';
import { profile } from '../data/profile';
import { ui } from '../data/ui';
import SectionHeader from '../components/SectionHeader';
import ProjectConstellation from '../components/ProjectConstellation';

// Uma só constelação: cada projeto é uma estrela e o scroll percorre o caminho de estrela em estrela.
export default function Projects() {
  const { lang } = useLanguage();
  const t = ui[lang];
  const labels = {
    request: t.projectRequest,
    detailsShow: t.projectDetailsShow,
    detailsHide: t.projectDetailsHide,
    imageAlt: t.projectImageAlt,
    tech: t.techLabel,
    constellation: t.projectsConstellation,
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="relative flex h-svh flex-col overflow-hidden pt-20"
    >
      <div className="flex items-end justify-between gap-4 px-5 pb-2 sm:px-8">
        <SectionHeader
          id="projects-title"
          eyebrow={t.sections.projects.eyebrow}
          title={t.sections.projects.title}
        />
        <p className="label hidden max-w-[28ch] text-right md:block">{t.projectsHint}</p>
      </div>
      <ProjectConstellation
        projects={projects}
        lang={lang}
        labels={labels}
        email={profile.email}
      />
    </section>
  );
}
