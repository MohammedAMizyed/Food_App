import { Link } from "react-router-dom"
import { useTranslation } from "react-i18next"
import { FiArrowUp, FiChevronRight, FiMail, FiMapPin, FiPhone } from "react-icons/fi"
import logo from "@/assets/logo-small-inverse 1.svg"
import { useCart } from "@/store/useCart"
import { useFavorite } from "@/store/useFavorite"

const navLinks = [
  { key: "home", path: "/" },
  { key: "about", path: "/about" },
  { key: "shop", path: "/shop" },
  { key: "contact", path: "/contact" },
]

function FooterLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <Link
      to={to}
      className="group inline-flex items-center gap-1.5 text-white/60 transition-colors duration-200 hover:text-white"
    >
      <FiChevronRight className="text-red-500 transition-transform duration-200 group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" />
      {children}
    </Link>
  )
}

export default function Footer() {
  const { t } = useTranslation()
  const cartCount = useCart((state) => state.cart.length)
  const favoriteCount = useFavorite((state) => state.favoriteList.length)

  return (
    <footer className="relative mt-16 overflow-hidden border-t border-white/10 bg-[#0b0b0b] text-white sm:mt-24">
      {/* red line on top */}
      <span className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-red-500 to-transparent" />

      <div className="container grid grid-cols-2 gap-x-6 gap-y-10 py-14 lg:grid-cols-[1.5fr_1fr_1fr_1.3fr]">
        {/* Brand */}
        <div className="col-span-2 lg:col-span-1">
          <Link to="/" className="inline-block">
            <img src={logo} alt="Logo" className="h-14" />
          </Link>
          <p className="mt-4 max-w-sm leading-relaxed text-white/60">{t("footer.about")}</p>
        </div>

        {/* Quick links */}
        <div>
          <h3 className="mb-4 text-lg font-semibold">{t("footer.quickLinks")}</h3>
          <ul className="space-y-3">
            {navLinks.map((link) => (
              <li key={link.key}>
                <FooterLink to={link.path}>{t(`header.nav.${link.key}`)}</FooterLink>
              </li>
            ))}
          </ul>
        </div>

        {/* Account */}
        <div>
          <h3 className="mb-4 text-lg font-semibold">{t("footer.account")}</h3>
          <ul className="space-y-3">
            <li>
              <FooterLink to="/favorite">
                {t("header.favorite")}
                <span className="rounded-full bg-red-500/15 px-2 text-xs text-red-400">{favoriteCount}</span>
              </FooterLink>
            </li>
            <li>
              <FooterLink to="/cart">
                {t("header.cart")}
                <span className="rounded-full bg-red-500/15 px-2 text-xs text-red-400">{cartCount}</span>
              </FooterLink>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div className="col-span-2 lg:col-span-1">
          <h3 className="mb-4 text-lg font-semibold">{t("footer.contact")}</h3>
          <ul className="space-y-3 text-white/60">
            <li className="flex items-center gap-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white/5 text-red-500">
                <FiMapPin />
              </span>
              {t("contact.info.street")}, {t("contact.info.city")}
            </li>
            <li className="flex items-center gap-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white/5 text-red-500">
                <FiPhone />
              </span>
              <span dir="ltr">+970 59 000 0000</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white/5 text-red-500">
                <FiMail />
              </span>
              <span dir="ltr">hello@foodapp.com</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container flex flex-col items-center justify-between gap-4 py-5 text-center text-sm text-white/60 sm:flex-row sm:text-start">
          <p>
            ©{new Date().getFullYear()} {t("footer.madeBy")}{" "}
            <span className="font-semibold text-[#D62828]">Mohammed A. Mizyed</span>.{" "}
            {t("footer.rights")}
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group flex cursor-pointer items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-white transition-all duration-200 hover:border-red-500 hover:bg-red-500"
          >
            {t("footer.backToTop")}
            <FiArrowUp className="transition-transform duration-300 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  )
}
