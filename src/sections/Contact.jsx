import { Card, Link } from '@heroui/react';
import useLanguage from '../hooks/useLanguage';
import { profile } from '../data/profile';
import { ui } from '../data/ui';
import Section from '../components/Section';
import MailIcon from '../components/icons/MailIcon';
import LinkedInIcon from '../components/icons/LinkedInIcon';
import GitHubIcon from '../components/icons/GitHubIcon';
import MapPinIcon from '../components/icons/MapPinIcon';

export default function Contact() {
  const { lang } = useLanguage();
  const t = ui[lang];
  const labels = t.contactLabels;

  // Sem telefone e sem formulário, de propósito.
  const items = [
    { id: 'email', label: labels.email, value: profile.email, href: `mailto:${profile.email}`, Icon: MailIcon },
    { id: 'linkedin', label: labels.linkedin, value: profile.linkedinLabel, href: profile.linkedin, Icon: LinkedInIcon, external: true },
    { id: 'github', label: labels.github, value: profile.githubLabel, href: profile.github, Icon: GitHubIcon, external: true },
    { id: 'location', label: labels.location, value: profile.location, Icon: MapPinIcon },
  ];

  return (
    <Section
      id="contact"
      eyebrow={t.sections.contact.eyebrow}
      title={t.sections.contact.title}
      description={t.sections.contact.description}
    >
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {items.map(({ id, label, value, href, Icon, external }) => (
          <li key={id}>
            <Card className="h-full border border-border">
              <Card.Content className="flex flex-row items-center gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
                  <Icon />
                </span>
                <div className="flex min-w-0 flex-col">
                  <span className="text-sm text-muted">{label}</span>
                  {href ? (
                    <Link
                      href={href}
                      target={external ? '_blank' : undefined}
                      rel={external ? 'noopener noreferrer' : undefined}
                      className="inline-flex min-h-11 items-center break-all font-medium text-foreground underline decoration-accent decoration-2 underline-offset-4 hover:text-accent-hover"
                    >
                      {value}
                    </Link>
                  ) : (
                    <span className="flex min-h-11 items-center font-medium">{value}</span>
                  )}
                </div>
              </Card.Content>
            </Card>
          </li>
        ))}
      </ul>
    </Section>
  );
}
