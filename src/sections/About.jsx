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

/*
  Estrutura (inspirada em páginas "sobre" de portfólios premiados):
  1. Frase grande a toda a largura.
  2. Retrato grande que fica fixo (sticky) enquanto o texto passa ao lado.
  3. Texto em blocos curtos, cada um com um título pequeno.
  4. Faixa de factos no fim.
*/
export default function About() {
  const { lang } = useLanguage();
  const t = ui[lang];
  const statement = t.aboutStatement;

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative px-5 pb-[8vh] pt-[16vh] sm:px-8"
    >
      <span className="label">{t.sections.about.eyebrow}</span>
      <h2
        id="about-title"
        data-words
        className="mt-4 max-w-[20ch] font-display text-[clamp(32px,5.2vw,80px)] font-bold leading-[1.04] tracking-[-0.025em] text-balance"
      >
        <Words text={statement.before} />
        <Words
          text={statement.highlight}
          className="text-flare"
        />
        <Words text={statement.after} />
      </h2>

      <div className="mt-[9vh] grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-[6vw]">
        <figure className="m-0 self-start lg:sticky lg:top-24">
          <div
            data-portrait
            className="relative aspect-[4/5] max-h-[78svh] w-full overflow-hidden border border-border"
          >
            <img
              src={profile.portrait}
              alt={t.portraitAlt}
              width="900"
              height="1125"
              loading="lazy"
              className="size-full object-cover will-change-transform"
              data-portrait-img
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-1/3 bg-[linear-gradient(transparent,rgba(5,2,8,0.85))]"
            />
            <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
              <span className="font-display text-xl font-bold leading-tight">{profile.name}</span>
              <span className="label !text-foreground/80">{profile.location}</span>
            </figcaption>
          </div>
        </figure>

        <div>
          <dl className="m-0 border-t border-border">
            {profile[lang].about.map((block) => (
              <div
                key={block.title}
                data-reveal
                className="grid grid-cols-1 gap-2 border-b border-border py-7 sm:grid-cols-[170px_minmax(0,1fr)] sm:gap-6"
              >
                <dt className="label pt-1.5">{block.title}</dt>
                <dd className="m-0 max-w-[60ch] text-lg leading-relaxed text-[#ecdcd6]">{block.text}</dd>
              </div>
            ))}
          </dl>
          <dl className="mt-10 grid grid-cols-1 gap-px border border-border bg-border sm:grid-cols-3">
            {t.facts.map((fact) => (
              <div
                key={fact.label}
                className="glass p-5"
              >
                <dt className="label">{fact.label}</dt>
                <dd className="m-0 mt-1 font-display text-lg font-bold">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
