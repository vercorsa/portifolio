import useLanguage from '../hooks/useLanguage';
import { profile } from '../data/profile';
import { ui } from '../data/ui';

// Divide o nome em letras para a animação de desintegração (scenes.js usa [data-char]).
function SplitLine({ text }) {
  return (
    // O padding de cima dá espaço ao til e aos acentos (o overflow escondido cortava-os);
    // a margem negativa compensa para as linhas não se afastarem.
    <span className="-mt-[0.18em] block overflow-hidden whitespace-nowrap pb-[0.06em] pt-[0.18em]">
      {text.split('').map((char, index) => (
        <span
          // A ordem das letras é fixa, por isso o índice serve de chave.
          key={`${char}-${index}`}
          data-char
          className="inline-block will-change-transform"
        >
          {char}
        </span>
      ))}
    </span>
  );
}

export default function Hero() {
  const { lang } = useLanguage();
  const t = ui[lang];
  const content = profile[lang];
  const [first, ...rest] = profile.name.split(' ');

  return (
    <>
      <section
        id="top"
        aria-label={profile.name}
        className="relative flex h-svh flex-col justify-end px-5 pb-[9vh] sm:px-8"
      >
        <dl
          data-hero-readout
          className="absolute right-5 top-24 hidden flex-col items-end gap-1 text-right sm:flex sm:right-8"
        >
          {t.readout.map((item) => (
            <div
              key={item.label}
              className="flex flex-col items-end"
            >
              <dt className="label">{item.label}</dt>
              <dd className="mb-2 font-mono text-[13px] text-foreground">{item.value}</dd>
            </div>
          ))}
        </dl>

        <ul
          data-hero-fade
          className="mb-4 flex flex-wrap gap-x-5 gap-y-1"
        >
          {t.kicker.map((item) => (
            <li
              key={item}
              className="label"
            >
              {item}
            </li>
          ))}
        </ul>

        <h1
          aria-label={profile.name}
          className="font-display text-[clamp(44px,13.5vw,230px)] font-extrabold leading-[0.9] tracking-[-0.035em]"
        >
          <span aria-hidden="true">
            <SplitLine text={first} />
            <SplitLine text={rest.join(' ')} />
          </span>
        </h1>

        <div
          data-hero-fade
          className="mt-6 flex flex-wrap items-end justify-between gap-6"
        >
          <p className="m-0 max-w-[38ch] text-[17px] text-[#f0dcd2]">
            {content.tagline.map((part) => (
              <span
                key={part.text}
                className={part.highlight ? 'text-flare' : undefined}
              >
                {part.text}
              </span>
            ))}
          </p>
          <div className="flex items-center gap-3">
            <span
              className="scroll-cue-line"
              aria-hidden="true"
            />
            <span className="label">{t.scrollCue}</span>
          </div>
        </div>
      </section>
      {/* Espaço de scroll durante o qual a cena 1 fica fixa e a supernova cresce. */}
      <div
        aria-hidden="true"
        className="h-[160vh] motion-reduce:hidden"
      />
    </>
  );
}
