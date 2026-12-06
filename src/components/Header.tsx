import { useEffect, useState, type ReactNode } from "react"
import { Link, NavLink, useLocation } from "react-router-dom"
import { useTranslation } from "react-i18next"
import { IoCartOutline } from "react-icons/io5"
import { FaHeart } from "react-icons/fa6"
import { FiChevronRight, FiGlobe, FiHome, FiInfo, FiPhone, FiShoppingBag, FiX } from "react-icons/fi"
import { HiOutlineMenuAlt3 } from "react-icons/hi"
import logo from "@/assets/logo-small-inverse 1.svg"
import { cn } from "@/lib/utils"
import { useDirection } from "@/hooks/useDirection"
import { useCart } from "@/store/useCart"
import { useFavorite } from "@/store/useFavorite"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

const links = [
  { key: "home", path: "/", end: true, icon: FiHome },
  { key: "about", path: "/about", end: false, icon: FiInfo },
  { key: "shop", path: "/shop", end: false, icon: FiShoppingBag },
  { key: "contact", path: "/contact", end: false, icon: FiPhone },
]

function CountBadge({ count, className }: { count: number; className?: string }) {
  return (
    <span
      key={count}
      className={cn(
        "flex size-[22px] animate-in zoom-in items-center justify-center rounded-full bg-[#D62828] text-xs font-bold text-white",
        className,
      )}
    >
      {count}
    </span>
  )
}

function IconLink({
  to,
  label,
  count,
  className,
  children,
}: {
  to: string
  label: string
  count: number
  className?: string
  children: ReactNode
}) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Link
          to={to}
          aria-label={label}
          className={cn(
            "relative flex size-10 items-center justify-center rounded-full border-2 border-white text-xl text-white transition-colors duration-200 hover:border-red-500 hover:bg-red-500",
            className,
          )}
        >
          {children}
          <CountBadge count={count} className="absolute -end-2 -top-2" />
        </Link>
      </TooltipTrigger>
      <TooltipContent className="bg-white text-black">{label}</TooltipContent>
    </Tooltip>
  )
}

function LanguageToggle({ className }: { className?: string }) {
  const { t, i18n } = useTranslation()
  const next = i18n.resolvedLanguage === "ar" ? "en" : "ar"

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          type="button"
          onClick={() => i18n.changeLanguage(next)}
          aria-label={t("header.switchLanguage")}
          lang={next}
          className={cn(
            "group flex h-10 cursor-pointer items-center gap-2 rounded-full border-2 border-white px-3 font-semibold text-white transition-all duration-200 hover:border-red-500 hover:bg-red-500 active:scale-95",
            className,
          )}
        >
          <FiGlobe className="transition-transform duration-500 group-hover:rotate-180" />
          {t("header.languageButton")}
        </button>
      </TooltipTrigger>
      <TooltipContent className="bg-white text-black">{t("header.switchLanguage")}</TooltipContent>
    </Tooltip>
  )
}

/** EN | عربي segmented switch used inside the mobile menu. */
function LanguageSwitch() {
  const { t, i18n } = useTranslation()
  const options = [
    { code: "en", label: "English" },
    { code: "ar", label: "العربية" },
  ]
  return (
    <div>
      <p className="mb-2 flex items-center gap-2 text-sm text-white/50">
        <FiGlobe /> {t("header.language")}
      </p>
      <div className="grid grid-cols-2 gap-1 rounded-full bg-white/5 p-1">
        {options.map((option) => {
          const active = i18n.resolvedLanguage === option.code
          return (
            <button
              key={option.code}
              type="button"
              lang={option.code}
              aria-pressed={active}
              onClick={() => i18n.changeLanguage(option.code)}
              className={cn(
                "cursor-pointer rounded-full py-2 text-sm font-semibold transition-all duration-300",
                active ? "bg-red-500 text-white shadow-lg shadow-red-900/40" : "text-white/60 hover:text-white",
              )}
            >
              {option.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}

function MobileMenu({ cartCount, favoriteCount }: { cartCount: number; favoriteCount: number }) {
  const { t } = useTranslation()
  const dir = useDirection()
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)

  // Close the menu whenever the route changes.
  useEffect(() => {
    setOpen(false)
  }, [pathname])

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <button
          type="button"
          aria-label={t("header.openMenu")}
          className="flex size-10 items-center justify-center rounded-full border-2 border-white text-2xl text-white transition-colors active:bg-red-500"
        >
          <HiOutlineMenuAlt3 className="rtl:-scale-x-100" />
        </button>
      </SheetTrigger>

      <SheetContent
        side={dir === "rtl" ? "left" : "right"}
        showCloseButton={false}
        aria-describedby={undefined}
        className="w-[86%] max-w-sm gap-0 border-white/10 bg-[#0e0e0e] p-0 text-white"
      >
        <SheetTitle className="sr-only">{t("header.menu")}</SheetTitle>

        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <img src={logo} alt="Logo" className="h-11" />
          <SheetClose
            aria-label={t("header.close")}
            className="flex size-10 cursor-pointer items-center justify-center rounded-full bg-white/5 text-xl transition-all duration-300 hover:rotate-90 hover:bg-red-500"
          >
            <FiX />
          </SheetClose>
        </div>

        <div className="flex flex-1 flex-col overflow-y-auto px-5 py-6">
          <p className="mb-3 text-xs font-semibold tracking-widest text-white/40 uppercase">
            {t("header.menu")}
          </p>

          {/* Links */}
          <nav className="flex flex-col gap-1.5">
            {links.map(({ key, path, end, icon: Icon }, i) => (
              <NavLink
                key={path}
                to={path}
                end={end}
                style={{ animationDelay: `${100 + i * 60}ms` }}
                className={({ isActive }) =>
                  cn(
                    "group flex animate-in fade-in slide-in-from-end-4 fill-mode-both items-center gap-3 rounded-2xl px-4 py-3.5 text-lg font-medium transition-colors duration-200",
                    isActive ? "bg-red-500 text-white shadow-lg shadow-red-900/40" : "text-white/80 hover:bg-white/5",
                  )
                }
              >
                <Icon className="text-xl" />
                <span className="flex-1">{t(`header.nav.${key}`)}</span>
                <FiChevronRight className="opacity-50 transition-transform group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
              </NavLink>
            ))}
          </nav>

          {/* Favorite & cart */}
          <div
            className="mt-6 grid animate-in fade-in slide-in-from-bottom-4 fill-mode-both grid-cols-2 gap-3"
            style={{ animationDelay: "400ms" }}
          >
            {[
              { to: "/favorite", label: t("header.favorite"), count: favoriteCount, icon: <FaHeart /> },
              { to: "/cart", label: t("header.cart"), count: cartCount, icon: <IoCartOutline /> },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  "relative flex flex-col items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.03] py-4 transition-colors hover:border-red-500/50",
                  pathname === item.to && "border-red-500 bg-red-500/10",
                )}
              >
                <span className="text-2xl text-red-500">{item.icon}</span>
                <span className="text-sm font-medium">{item.label}</span>
                <CountBadge count={item.count} className="absolute end-3 top-3" />
              </Link>
            ))}
          </div>

          {/* Language */}
          <div className="mt-auto pt-8">
            <LanguageSwitch />
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}

export default function Header() {
  const { t } = useTranslation()
  const cartCount = useCart((state) => state.cart.length)
  const favoriteCount = useFavorite((state) => state.favoriteList.length)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled ? "bg-black/80 py-2 shadow-lg backdrop-blur-md" : "py-4",
      )}
    >
      <TooltipProvider>
        <div className="container flex items-center justify-between">
          <Link to="/" aria-label={t("header.goHome")}>
            <img
              className={cn("h-12 w-auto transition-all duration-300 sm:h-auto", scrolled && "h-10 sm:h-12")}
              src={logo}
              alt="Logo"
            />
          </Link>

          <nav className="hidden sm:block">
            <ul className="flex items-center gap-7">
              {links.map((link) => (
                <li key={link.path}>
                  <NavLink
                    to={link.path}
                    end={link.end}
                    className={({ isActive }) =>
                      cn(
                        "relative text-[20px] font-medium transition-colors duration-200 hover:text-white",
                        "after:absolute after:start-0 after:-bottom-1.5 after:h-0.5 after:bg-red-500 after:transition-all after:duration-300",
                        isActive
                          ? "text-white after:w-full"
                          : "text-white/50 after:w-0 hover:after:w-full",
                      )
                    }
                  >
                    {t(`header.nav.${link.key}`)}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="hidden items-center gap-4 sm:flex">
            <LanguageToggle />
            <IconLink to="/favorite" label={t("header.goFavorite")} count={favoriteCount}>
              <FaHeart />
            </IconLink>
            <IconLink to="/cart" label={t("header.goCart")} count={cartCount}>
              <IoCartOutline />
            </IconLink>
          </div>

          {/* Mobile: cart shortcut + menu (language lives inside the menu) */}
          <div className="flex items-center gap-3 sm:hidden">
            <IconLink to="/cart" label={t("header.goCart")} count={cartCount}>
              <IoCartOutline />
            </IconLink>
            <MobileMenu cartCount={cartCount} favoriteCount={favoriteCount} />
          </div>
        </div>
      </TooltipProvider>
    </header>
  )
}
