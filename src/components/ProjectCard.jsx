import { useId, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Button } from '@heroui/react';
import MailIcon from './icons/MailIcon';
import TechChips from './TechChips';

// Abre o ecrã "Escrever" do Gmail com destinatário, assunto e texto já preenchidos.
function buildGmailLink(to, subject, body) {
  const params = new URLSearchParams({ view: 'cm', fs: '1', to, su: subject, body });
  return `https://mail.google.com/mail/?${params.toString()}`;
}

export default function ProjectCard({ project, index, total, lang, labels, email }) {
  const content = project[lang];
  const request = labels.request;
  const [isOpen, setIsOpen] = useState(false);
  const detailsId = useId();
  const number = `${String(index + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;

  return (
    <article className="glass relative flex min-h-[52vh] w-[min(82vw,520px)] flex-none flex-col gap-4 overflow-hidden border border-border p-6 sm:p-7">
      {project.image && (
        <img
          src={project.image}
          alt={`${labels.imageAlt}: ${content.name}`}
          loading="lazy"
          width="640"
          height="360"
          className="aspect-video w-full object-cover"
        />
      )}
      <div className="flex justify-between gap-3">
        <span className="label">{number}</span>
        <span className="label text-right">{content.status ?? content.context}</span>
      </div>

      <h3 className="mt-auto font-display text-[clamp(22px,3vw,40px)] font-extrabold leading-tight tracking-[-0.02em]">{content.name}</h3>
      <p className="m-0 text-[#e2d0cb]">{content.description}</p>

      {content.details && (
        <div className="flex flex-col gap-2">
          <Button
            variant="ghost"
            size="sm"
            onPress={() => setIsOpen((current) => !current)}
            aria-expanded={isOpen}
            aria-controls={detailsId}
            className="label min-h-11 self-start px-0 !text-foreground underline decoration-ember decoration-1 underline-offset-4"
          >
            {isOpen ? labels.detailsHide : labels.detailsShow}
            <span className="sr-only">: {content.name}</span>
          </Button>
          <AnimatePresence initial={false}>
            {isOpen && (
              <motion.ul
                id={detailsId}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className="flex list-disc flex-col gap-2 overflow-hidden pl-5 text-sm leading-relaxed text-muted marker:text-ember"
              >
                {content.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>
      )}

      <TechChips
        items={project.tech}
        label={labels.tech}
      />

      <a
        href={buildGmailLink(email, request.subject(content.name), request.body(content.name))}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-11 items-end gap-2 self-start border-b border-ember pb-0.5 font-semibold text-foreground"
      >
        <MailIcon className="size-4" />
        {request.label} ↗
        <span className="sr-only">: {content.name} ({request.hint})</span>
      </a>
    </article>
  );
}
