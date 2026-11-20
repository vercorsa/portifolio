import { createContext, useContext } from 'react';

export const LanguageContext = createContext({
  lang: 'pt',
  toggleLanguage: () => {},
});

export default function useLanguage() {
  return useContext(LanguageContext);
}
