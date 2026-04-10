import { createContext, useContext } from 'react'

export const LanguageContext = createContext({
  lang: 'en',
  setLang: () => {},
  t: {},
})

export function useLanguage() {
  return useContext(LanguageContext)
}
