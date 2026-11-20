import { Fragment } from 'react';
import useLanguage from '../hooks/useLanguage';
import { profile } from '../data/profile';
import { ui } from '../data/ui';

// Palavras em caixas com overflow escondido, para subirem uma a uma (scenes.js usa [data-word]).
function Words({ text, className }) {
  // O espaço fica fora da caixa: dentro de um inline-block seria colapsado e as palavras colavam-se.
  const words = text.split(' ');
  return words.map((word, index) => (
    <Fragment key={`${word}-${index}`}>
      {word && (
        <span className="inline-block overflow-hidden align-top">
          <span
            data-word
            className={`inline-block ${className ?? ''}`}
          >
            {word}
          </span>
        </span>
      )}
      {index < words.length - 1 && ' '}
    </Fragment>
  ));
}

export default function About() {
  const { lang } = useLanguage();
  const t = ui[lang];
  const statement = t.aboutStatement;

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative grid min-h-svh grid-cols-1 items-center gap-[6vw] px-5 py-[18vh] sm:px-8 lg:grid-cols-[1fr_1.3fr]"
    >
      <div>
        <span className="label">{t.sections.about.eyebrow}</span>
        <h2
          id="about-title"
          data-words
          className="mt-4 font-display text-[clamp(30px,4.6vw,64px)] font-bold leading-[1.08] tracking-[-0.02em] text-balance"
        >
          <Words text={statement.before} />
          <Words
            text={statement.highlight}
            className="text-flare"
          />
          <Words text={statement.after} />
        </h2>
      </div>

      <div data-reveal>
        {profile.photo && (
          <img
            src={profile.photo}
            alt={profile.name}
            width="160"
            height="160"
            className="mb-7 size-36 rounded-full border-2 border-ember/70 object-cover shadow-[0_0_60px_-10px_var(--ember)] sm:size-40"
          />
        )}
        {profile[lang].about.map((paragraph) => (
          <p
            key={paragraph}
            className="mb-4 max-w-[54ch] text-lg text-[#e9d9d3]"
          >
            {paragraph}
          </p>
        ))}
        <dl className="mt-7 grid grid-cols-1 gap-px border border-border bg-border sm:grid-cols-3">
          {t.facts.map((fact) => (
            <div
              key={fact.label}
              className="glass p-4"
            >
              <dt className="label">{fact.label}</dt>
              <dd className="font-display text-[15px] font-bold">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
