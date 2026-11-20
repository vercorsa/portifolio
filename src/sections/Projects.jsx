import useLanguage from '../hooks/useLanguage';
import { projects } from '../data/projects';
import { profile } from '../data/profile';
import { ui } from '../data/ui';
import SectionHeader from '../components/SectionHeader';
import ProjectCard from '../components/ProjectCard';

// Pista horizontal: a secção fica fixa e os cartões passam enquanto se desliza (scenes.js).
// Com movimento reduzido, a pista passa a deslizar com o dedo / barra horizontal.
export default function Projects() {
  const { lang } = useLanguage();
  const t = ui[lang];
  const labels = {
    request: t.projectRequest,
    detailsShow: t.projectDetailsShow,
    detailsHide: t.projectDetailsHide,
    imageAlt: t.projectImageAlt,
    tech: t.techLabel,
  };
  const total = projects.length;

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="relative flex min-h-svh flex-col justify-center overflow-hidden py-10"
    >
      <div className="mb-[4vh] flex items-end justify-between gap-4 px-5 sm:px-8">
        <SectionHeader
          id="projects-title"
          eyebrow={t.sections.projects.eyebrow}
          title={t.sections.projects.title}
        />
        <span
          id="projects-count"
          className="font-mono text-[13px] tabular-nums text-muted"
          aria-hidden="true"
        >
          01 / {String(total).padStart(2, '0')}
        </span>
      </div>
      <div className="motion-reduce:overflow-x-auto">
        <ul
          id="projects-track"
          className="flex w-max gap-[3vw] pl-5 pr-[12vw] will-change-transform sm:pl-8"
        >
          {projects.map((project, index) => (
            <li
              key={project.id}
              className="flex"
            >
              <ProjectCard
                project={project}
                index={index}
                total={total}
                lang={lang}
                labels={labels}
                email={profile.email}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
