import { motion } from 'framer-motion';
import { buttonVariants } from '@heroui/react';
import useLanguage from '../hooks/useLanguage';
import { profile } from '../data/profile';
import { ui } from '../data/ui';
import GitHubIcon from '../components/icons/GitHubIcon';
import LinkedInIcon from '../components/icons/LinkedInIcon';

export default function Hero() {
  const { lang } = useLanguage();
  const t = ui[lang];
  const content = profile[lang];

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative overflow-hidden pt-16"
    >
      {/* Brilho vermelho discreto atrás do texto; puramente decorativo. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-30%] size-[28rem] rounded-full bg-accent/10 blur-3xl dark:bg-accent/15 sm:right-[-10%] lg:size-[36rem]"
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="relative mx-auto flex min-h-[calc(100svh-4rem)] w-full max-w-6xl flex-col justify-center gap-6 px-4 py-16 sm:px-6 lg:px-8"
      >
        {profile.photo && (
          <img
            src={profile.photo}
            alt={profile.name}
            width="112"
            height="112"
            className="size-28 rounded-full border-2 border-accent object-cover"
          />
        )}

        <div className="flex flex-col gap-3">
          <p className="text-base font-medium text-muted">{t.hello}</p>
          <h1
            id="hero-title"
            className="text-4xl font-bold leading-tight tracking-tight sm:text-6xl"
          >
            {profile.name}
          </h1>
          <p className="text-lg font-semibold sm:text-2xl">{content.title}</p>
        </div>

        <p className="max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
          {content.tagline.map((part) => (
            part.highlight
              ? <strong key={part.text} className="font-semibold text-accent">{part.text}</strong>
              : <span key={part.text}>{part.text}</span>
          ))}
        </p>

        <div className="flex flex-col gap-3 sm:flex-row">
          <a
            href="#projects"
            className={buttonVariants({ variant: 'primary', size: 'lg', className: 'min-h-12 w-full justify-center sm:w-auto' })}
          >
            {t.ctaProjects}
          </a>
          <a
            href="#contact"
            className={buttonVariants({ variant: 'outline', size: 'lg', className: 'min-h-12 w-full justify-center sm:w-auto' })}
          >
            {t.ctaContact}
          </a>
        </div>

        <ul className="flex items-center gap-2">
          <li>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex size-11 items-center justify-center rounded-full text-muted transition-colors hover:bg-default hover:text-accent"
            >
              <GitHubIcon className="size-6" />
            </a>
          </li>
          <li>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex size-11 items-center justify-center rounded-full text-muted transition-colors hover:bg-default hover:text-accent"
            >
              <LinkedInIcon className="size-6" />
            </a>
          </li>
        </ul>
      </motion.div>
    </section>
  );
}
