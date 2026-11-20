import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Button } from '@heroui/react';
import useLanguage from '../hooks/useLanguage';
import { ui, sectionIds } from '../data/ui';
import { profile } from '../data/profile';
import LanguageToggle from './LanguageToggle';
import MenuIcon from './icons/MenuIcon';
import CloseIcon from './icons/CloseIcon';

export default function Navbar() {
  const { lang } = useLanguage();
  const t = ui[lang];
  const [isOpen, setIsOpen] = useState(false);

  // Fecha o menu com Escape e quando o ecrã passa a desktop.
  useEffect(() => {
    if (!isOpen) return undefined;

    function onKeyDown(event) {
      if (event.key === 'Escape') setIsOpen(false);
    }

    const desktop = window.matchMedia('(min-width: 1024px)');
    function onResize(event) {
      if (event.matches) setIsOpen(false);
    }

    window.addEventListener('keydown', onKeyDown);
    desktop.addEventListener('change', onResize);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      desktop.removeEventListener('change', onResize);
    };
  }, [isOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* mix-blend-difference: o texto inverte sobre o clarão e continua legível. */}
      <nav
        aria-label={t.mainNav}
        className="flex h-16 w-full items-center justify-between gap-4 px-5 text-white mix-blend-difference sm:px-8"
      >
        <a
          href="#top"
          className="flex min-h-11 min-w-11 items-center font-display text-lg font-extrabold tracking-wide"
          onClick={() => setIsOpen(false)}
        >
          <span aria-hidden="true">JF</span>
          <span className="sr-only">{profile.name}</span>
        </a>

        <ul className="hidden items-center gap-6 lg:flex">
          {sectionIds.map((id) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className="label flex min-h-11 items-center !text-white/80 transition-colors hover:!text-white"
              >
                {t.nav[id]}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1">
          <LanguageToggle />
          <Button
            isIconOnly
            variant="ghost"
            onPress={() => setIsOpen((current) => !current)}
            aria-label={isOpen ? t.menuClose : t.menuOpen}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            className="size-11 text-white lg:hidden"
          >
            {isOpen ? <CloseIcon /> : <MenuIcon />}
          </Button>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="glass overflow-hidden border-y border-border lg:hidden"
          >
            <ul className="flex flex-col px-5 py-2">
              {sectionIds.map((id) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={() => setIsOpen(false)}
                    className="flex min-h-12 items-center font-display text-xl font-bold text-foreground transition-colors hover:text-accent"
                  >
                    {t.nav[id]}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
