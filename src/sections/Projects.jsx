import useLanguage from '../hooks/useLanguage';
import { projects } from '../data/projects';
import { profile } from '../data/profile';
import { ui } from '../data/ui';
import Section from '../components/Section';
import ProjectCard from '../components/ProjectCard';

export default function Projects() {
  const { lang } = useLanguage();
  const t = ui[lang];
  const labels = {
    request: t.projectRequest,
    detailsShow: t.projectDetailsShow,
    detailsHide: t.projectDetailsHide,
    imageAlt: t.projectImageAlt,
    tech: t.sections.skills.eyebrow,
  };

  return (
    <Section
      id="projects"
      eyebrow={t.sections.projects.eyebrow}
      title={t.sections.projects.title}
    >
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <li key={project.id}>
            <ProjectCard
              project={project}
              lang={lang}
              labels={labels}
              email={profile.email}
            />
          </li>
        ))}
      </ul>
    </Section>
  );
}
