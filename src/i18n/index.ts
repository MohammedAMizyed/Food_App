import i18n from "i18next"
import LanguageDetector from "i18next-browser-languagedetector"
import { initReactI18next } from "react-i18next"
import en from "./locales/en.json"
import ar from "./locales/ar.json"

export const languages = ["en", "ar"] as const
export type Language = (typeof languages)[number]

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      ar: { translation: ar },
    },
    fallbackLng: "en",
    supportedLngs: languages,
    // Remember the user's choice; default to English instead of the browser language.
    detection: {
      order: ["localStorage"],
      lookupLocalStorage: "lang",
      caches: ["localStorage"],
    },
    interpolation: { escapeValue: false },
  })

/** Flip the whole page between LTR and RTL whenever the language changes. */
const applyDirection = (lng: string) => {
  document.documentElement.lang = lng
  document.documentElement.dir = i18n.dir(lng)
}
applyDirection(i18n.resolvedLanguage ?? "en")
i18n.on("languageChanged", applyDirection)

export default i18n
