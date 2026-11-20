import useLanguage from '../hooks/useLanguage';
import { profile } from '../data/profile';
import { ui } from '../data/ui';
import MailIcon from '../components/icons/MailIcon';
import LinkedInIcon from '../components/icons/LinkedInIcon';
import GitHubIcon from '../components/icons/GitHubIcon';

// Fora do render: a regra de pureza do oxlint não deixa chamar new Date() dentro do componente.
const year = new Date().getFullYear();

export default function Contact() {
  const { lang } = useLanguage();
  const t = ui[lang];
  const labels = t.contactLabels;

  // Sem telefone e sem formulário, de propósito.
  const links = [
    { id: 'email', label: labels.email, value: profile.email, href: `mailto:${profile.email}`, Icon: MailIcon, primary: true },
    { id: 'linkedin', label: labels.linkedin, value: profile.linkedinLabel, href: profile.linkedin, Icon: LinkedInIcon, external: true },
    { id: 'github', label: labels.github, value: profile.githubLabel, href: profile.github, Icon: GitHubIcon, external: true },
  ];

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative flex min-h-svh flex-col items-center justify-center px-5 pb-8 pt-[16vh] text-center sm:px-8"
    >
      <span className="label">{t.sections.contact.eyebrow}</span>
      <h2
        id="contact-title"
        data-contact-title
        className="my-6 font-display text-[clamp(46px,11vw,170px)] font-extrabold leading-[0.92] tracking-[-0.035em] text-balance"
      >
        {t.sections.contact.title}
      </h2>
      <p className="mb-8 max-w-[44ch] text-muted">{t.sections.contact.description}</p>

      <ul className="flex flex-wrap justify-center gap-3">
        {links.map(({ id, label, value, href, Icon, external, primary }) => (
          <li key={id}>
            <a
              href={href}
              target={external ? '_blank' : undefined}
              rel={external ? 'noopener noreferrer' : undefined}
              className={`inline-flex min-h-[52px] items-center gap-2 rounded-full px-6 font-semibold transition-colors ${primary ? 'bg-foreground text-background hover:bg-flare' : 'border border-white/35 text-foreground hover:border-flare hover:text-flare'}`}
            >
              <Icon className="size-4" />
              <span>{label}</span>
              <span className="sr-only">: {value}</span>
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-6 select-all font-mono text-sm text-muted">{profile.email}</p>

      <footer className="mt-[16vh] flex w-full flex-wrap justify-between gap-3">
        <span className="label">© {year} · {profile.name}</span>
        <span className="label">{profile.location}</span>
      </footer>
    </section>
  );
}
