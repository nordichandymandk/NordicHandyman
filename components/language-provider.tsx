'use client';

import React, { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { translations } from '@/lib/translations';

type Language = 'da' | 'en';

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: typeof translations.da;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLang] = useState<Language>('da');

  const t = translations[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title =
      lang === 'da'
        ? 'Nordic Handyman — Tosproget ejendomspleje, fastprispakker & erhvervsaftaler | Storkøbenhavn'
        : 'Nordic Handyman — Bilingual Turnkey Property Care & Retainers | Greater Copenhagen';
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
