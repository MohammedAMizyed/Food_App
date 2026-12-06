import { useTranslation } from "react-i18next"

/** "rtl" for Arabic, "ltr" otherwise. Re-renders when the language changes. */
export const useDirection = () => {
  const { i18n } = useTranslation()
  return i18n.dir()
}
