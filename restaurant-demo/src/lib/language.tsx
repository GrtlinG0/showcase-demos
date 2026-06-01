'use client'

import { createContext, useContext, useState, type ReactNode } from 'react'
import { en } from '@/translations/en'
import { cs } from '@/translations/cs'

export type Language = 'en' | 'cs'
type Translations = typeof en

interface LanguageContextValue {
  language: Language
  t: Translations
  setLanguage: (lang: Language) => void
}

const LanguageContext = createContext<LanguageContextValue>({
  language: 'en',
  t: en,
  setLanguage: () => {},
})

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en')
  const t = language === 'en' ? en : cs
  return (
    <LanguageContext.Provider value={{ language, t, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  return useContext(LanguageContext)
}
