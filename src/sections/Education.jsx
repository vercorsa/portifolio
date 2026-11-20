import { Card } from '@heroui/react';
import useLanguage from '../hooks/useLanguage';
import { education } from '../data/education';
import { ui } from '../data/ui';
import Section from '../components/Section';

export default function Education() {
  const { lang } = useLanguage();
  const t = ui[lang].sections.education;

  return (
    <Section
      id="education"
      eyebrow={t.eyebrow}
      title={t.title}
    >
      <ol className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {education.map((item) => {
          const content = item[lang];
          return (
            <li key={item.id}>
              <Card className="h-full border border-border">
                <Card.Header className="flex flex-col gap-1">
                  {content.period && (
                    <p className="text-sm font-medium text-muted">{content.period}</p>
                  )}
                  <Card.Title className="text-lg font-semibold">{content.title}</Card.Title>
                  <p className="text-sm">{content.school}</p>
                </Card.Header>
                {content.description && (
                  <Card.Content>
                    <p className="leading-relaxed text-muted">{content.description}</p>
                  </Card.Content>
                )}
              </Card>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
