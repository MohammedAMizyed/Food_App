import { useTranslation } from "react-i18next"

export default function Footer() {
  const { t } = useTranslation()
  return (
    <footer className="container py-8 text-center text-[12px] font-semibold text-white sm:mt-20 sm:text-[20px]">
      ©{new Date().getFullYear()} {t("footer.madeBy")}{" "}
      <span className="text-[#D62828] underline">Mohammed A. Mizyed</span>. {t("footer.rights")}
    </footer>
  )
}
