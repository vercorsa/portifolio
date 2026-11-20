import { useEffect, useMemo, useState } from 'react';
import { LanguageContext } from '../hooks/useLanguage';

function getStoredLanguage() {
  try {
    return localStorage.getItem('lang') === 'en' ? 'en' : 'pt';
  } catch {
    return 'pt';
  }
}

export default function LanguageProvider({ children }) {
  const [lang, setLang] = useState(getStoredLanguage);

  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-PT' : 'en';
    try {
      localStorage.setItem('lang', lang);
    } catch {
      // Sem localStorage a língua vale só para esta visita.
    }
  }, [lang]);

  const value = useMemo(() => ({
    lang,
    toggleLanguage: () => setLang((current) => (current === 'pt' ? 'en' : 'pt')),
  }), [lang]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}
