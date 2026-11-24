import useLanguage from '../hooks/useLanguage';
import { projects } from '../data/projects';
import { profile } from '../data/profile';
import { ui } from '../data/ui';
import SectionHeader from '../components/SectionHeader';
import ProjectConstellation from '../components/ProjectConstellation';

// Uma só constelação: cada projeto é uma estrela. Ao chegar à secção o scroll bloqueia e a navegação
// é feita estrela a estrela; o botão ao lado do título salta para a secção seguinte.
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
    videoLabel: t.projectVideo,
    visitSite: t.projectVisit,
    newTab: t.newTab,
    prev: t.projectsPrev,
    next: t.projectsNext,
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="relative flex h-svh flex-col overflow-hidden pt-16 sm:pt-20"
    >
      <div className="flex items-end justify-between gap-4 px-5 pb-2 sm:px-8">
        <SectionHeader
          id="projects-title"
          eyebrow={t.sections.projects.eyebrow}
          title={t.sections.projects.title}
        />
        <div className="flex flex-col items-end gap-1 pb-1">
          <p className="label hidden max-w-[30ch] text-right lg:block">{t.projectsHint}</p>
          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent('projects-skip'))}
            className="label inline-flex min-h-11 items-center gap-2 border-b border-ember !text-foreground transition-colors hover:!text-flare"
          >
            {t.projectsSkip} ↓
          </button>
        </div>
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
