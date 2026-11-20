import { Card, Chip } from '@heroui/react';
import useLanguage from '../hooks/useLanguage';
import { skills } from '../data/skills';
import { ui } from '../data/ui';
import Section from '../components/Section';

// Alguns nomes são iguais nas duas línguas (string); outros têm tradução ({ pt, en }).
function translate(value, lang) {
  return typeof value === 'string' ? value : value[lang];
}

export default function Skills() {
  const { lang } = useLanguage();
  const t = ui[lang].sections.skills;

  return (
    <Section
      id="skills"
      eyebrow={t.eyebrow}
      title={t.title}
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((group) => (
          <Card
            key={group.id}
            className="border border-border"
          >
            <Card.Header>
              <Card.Title className="text-lg font-semibold">{group[lang]}</Card.Title>
            </Card.Header>
            <Card.Content>
              <ul
                aria-label={group[lang]}
                className="flex flex-wrap gap-2"
              >
                {group.items.map((item) => {
                  const name = translate(item.name, lang);
                  return (
                    <li key={name}>
                      <Chip
                        variant="soft"
                        color="default"
                      >
                        <Chip.Label>
                          {name}
                          {item.level && (
                            <span className="text-muted"> · {translate(item.level, lang)}</span>
                          )}
                        </Chip.Label>
                      </Chip>
                    </li>
                  );
                })}
              </ul>
            </Card.Content>
          </Card>
        ))}
      </div>
    </Section>
  );
}
