import { Card } from '@heroui/react';
import useLanguage from '../hooks/useLanguage';
import { experience } from '../data/experience';
import { ui } from '../data/ui';
import Section from '../components/Section';
import TechChips from '../components/TechChips';

export default function Experience() {
  const { lang } = useLanguage();
  const t = ui[lang].sections.experience;

  return (
    <Section
      id="experience"
      eyebrow={t.eyebrow}
      title={t.title}
    >
      <ol className="flex flex-col gap-4">
        {experience.map((job) => {
          const content = job[lang];
          return (
            <li key={job.id}>
              <Card className="border border-border border-l-4 border-l-accent">
                <Card.Header className="flex flex-col gap-1">
                  <Card.Title className="text-lg font-semibold sm:text-xl">{content.role}</Card.Title>
                  <p className="font-medium">{job.company}</p>
                  <p className="text-sm text-muted">
                    {content.period} · {content.place}
                  </p>
                </Card.Header>
                <Card.Content className="flex flex-col gap-4">
                  <p className="max-w-3xl leading-relaxed text-muted">{content.summary}</p>
                  <TechChips
                    items={job.tech}
                    label={t.eyebrow}
                  />
                </Card.Content>
              </Card>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
