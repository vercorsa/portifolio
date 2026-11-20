import { useId, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Button, Card, Chip, buttonVariants } from '@heroui/react';
import MailIcon from './icons/MailIcon';
import TechChips from './TechChips';

// Abre o ecrã "Escrever" do Gmail com destinatário, assunto e texto já preenchidos.
function buildGmailLink(to, subject, body) {
  const params = new URLSearchParams({ view: 'cm', fs: '1', to, su: subject, body });
  return `https://mail.google.com/mail/?${params.toString()}`;
}

export default function ProjectCard({ project, lang, labels, email }) {
  const content = project[lang];
  const request = labels.request;
  const [isOpen, setIsOpen] = useState(false);
  const detailsId = useId();

  return (
    <Card className="h-full overflow-hidden border border-border">
      {project.image && (
        <img
          src={project.image}
          alt={`${labels.imageAlt}: ${content.name}`}
          loading="lazy"
          width="640"
          height="360"
          className="-mx-4 -mt-4 aspect-video w-[calc(100%+2rem)] max-w-none object-cover"
        />
      )}
      <Card.Header className="flex flex-col items-start gap-2">
        <Card.Title className="text-lg font-semibold">{content.name}</Card.Title>
        {content.context && (
          <p className="text-sm text-muted">{content.context}</p>
        )}
        {content.status && (
          <Chip
            size="sm"
            variant="soft"
            color="accent"
          >
            {content.status}
          </Chip>
        )}
      </Card.Header>
      <Card.Content className="flex flex-1 flex-col gap-4">
        <Card.Description className="leading-relaxed text-muted">{content.description}</Card.Description>

        {content.details && (
          <div className="flex flex-col gap-2">
            <Button
              variant="ghost"
              size="sm"
              onPress={() => setIsOpen((current) => !current)}
              aria-expanded={isOpen}
              aria-controls={detailsId}
              className="min-h-11 self-start px-2 font-medium text-foreground underline decoration-accent decoration-2 underline-offset-4"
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
                  className="flex list-disc flex-col gap-2 overflow-hidden pl-5 text-sm leading-relaxed text-muted marker:text-accent"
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
      </Card.Content>
      <Card.Footer>
        <a
          href={buildGmailLink(email, request.subject(content.name), request.body(content.name))}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonVariants({ variant: 'outline', size: 'md', className: 'min-h-11 w-full justify-center gap-2' })}
        >
          <MailIcon className="size-4" />
          {request.label}
          <span className="sr-only">: {content.name} ({request.hint})</span>
        </a>
      </Card.Footer>
    </Card>
  );
}
