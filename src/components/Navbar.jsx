import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Button } from '@heroui/react';
import useLanguage from '../hooks/useLanguage';
import { ui, sectionIds } from '../data/ui';
import { profile } from '../data/profile';
import ThemeToggle from './ThemeToggle';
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
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/85 backdrop-blur-md">
      <nav
        aria-label={t.mainNav}
        className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8"
      >
        <a
          href="#top"
          className="flex min-h-11 min-w-11 items-center gap-2 rounded-md text-lg font-bold tracking-tight"
          onClick={() => setIsOpen(false)}
        >
          <span aria-hidden="true">
            J<span className="text-accent">F</span>
          </span>
          <span className="hidden whitespace-nowrap text-base font-semibold sm:inline">{profile.name}</span>
          <span className="sr-only sm:hidden">{profile.name}</span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {sectionIds.map((id) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className="flex min-h-11 items-center rounded-md px-3 text-sm font-medium text-muted transition-colors hover:text-foreground"
              >
                {t.nav[id]}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1">
          <LanguageToggle />
          <ThemeToggle />
          <Button
            isIconOnly
            variant="ghost"
            onPress={() => setIsOpen((current) => !current)}
            aria-label={isOpen ? t.menuClose : t.menuOpen}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            className="size-11 lg:hidden"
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
            className="overflow-hidden border-t border-border lg:hidden"
          >
            <ul className="flex flex-col px-4 py-2">
              {sectionIds.map((id) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={() => setIsOpen(false)}
                    className="flex min-h-12 items-center rounded-md px-2 text-base font-medium text-foreground transition-colors hover:text-accent"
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
