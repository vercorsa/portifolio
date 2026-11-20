import { Button } from '@heroui/react';
import useTheme from '../hooks/useTheme';
import useLanguage from '../hooks/useLanguage';
import { ui } from '../data/ui';
import SunIcon from './icons/SunIcon';
import MoonIcon from './icons/MoonIcon';

export default function ThemeToggle() {
  const [theme, toggleTheme] = useTheme();
  const { lang } = useLanguage();
  const t = ui[lang];

  return (
    <Button
      isIconOnly
      variant="ghost"
      onPress={toggleTheme}
      aria-label={theme === 'dark' ? t.themeToLight : t.themeToDark}
      className="size-11 text-muted hover:text-foreground"
    >
      {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
    </Button>
  );
}
