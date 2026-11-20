import { Button } from '@heroui/react';
import useLanguage from '../hooks/useLanguage';
import { ui } from '../data/ui';

export default function LanguageToggle() {
  const { lang, toggleLanguage } = useLanguage();

  return (
    <Button
      variant="ghost"
      onPress={toggleLanguage}
      className="h-11 min-w-11 px-3 text-sm font-semibold text-muted hover:text-foreground"
    >
      {/* Mostra a língua para onde se muda, como nos seletores habituais.
          O texto visível faz parte do nome acessível (WCAG 2.5.3). */}
      <span lang={lang === 'pt' ? 'en' : 'pt-PT'}>
        {lang === 'pt' ? 'EN' : 'PT'}
        <span className="sr-only">: {ui[lang].languageSwitch}</span>
      </span>
    </Button>
  );
}
