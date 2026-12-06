import { useEffect, useState, type ReactNode } from "react"
import { Link, NavLink } from "react-router-dom"
import { useTranslation } from "react-i18next"
import { IoCartOutline } from "react-icons/io5"
import { FaHeart } from "react-icons/fa6"
import { FiGlobe } from "react-icons/fi"
import { VscListSelection } from "react-icons/vsc"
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
import { Sheet, SheetClose, SheetContent, SheetTrigger } from "@/components/ui/sheet"

const links = [
  { key: "home", path: "/", end: true },
  { key: "about", path: "/about" },
  { key: "shop", path: "/shop" },
  { key: "contact", path: "/contact" },
] as const

function IconLink({
  to,
  label,
  count,
  children,
}: {
  to: string
  label: string
  count: number
  children: ReactNode
}) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Link
          to={to}
          aria-label={label}
          className="relative flex size-10 items-center justify-center rounded-full border-2 border-white text-xl text-white transition-colors duration-200 hover:border-red-500 hover:bg-red-500"
        >
          {children}
          <span
            key={count}
            className="absolute -end-2 -top-2 flex size-[22px] animate-in zoom-in items-center justify-center rounded-full bg-[#D62828] text-xs font-bold"
          >
            {count}
          </span>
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

export default function Header() {
  const { t } = useTranslation()
  const dir = useDirection()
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
        <div className="container mx-auto flex items-center justify-between">
          <Link to="/" aria-label={t("header.goHome")}>
            <img
              className={cn(
                "w-[50px] transition-all duration-300 sm:w-auto",
                scrolled && "sm:h-12",
              )}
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
                    end={"end" in link}
                    className={({ isActive }) =>
                      cn(
                        "relative text-[20px] font-medium transition-colors duration-200 hover:text-white",
                        "after:absolute after:-bottom-1.5 after:start-0 after:h-0.5 after:bg-red-500 after:transition-all after:duration-300",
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

          {/* Mobile */}
          <div className="flex items-center gap-3 sm:hidden">
            <LanguageToggle className="h-9 px-2.5 text-sm" />
            <Sheet>
              <SheetTrigger asChild>
                <button type="button" aria-label={t("header.openMenu")} className="text-white">
                  <VscListSelection className="text-3xl" />
                </button>
              </SheetTrigger>
              <SheetContent
                side={dir === "rtl" ? "left" : "right"}
                className="w-[220px] bg-black text-center text-white"
              >
                <div className="mt-10 flex flex-col gap-6">
                  {links.map((link) => (
                    <SheetClose asChild key={link.path}>
                      <NavLink
                        to={link.path}
                        end={"end" in link}
                        className={({ isActive }) =>
                          cn("text-xl font-medium", isActive ? "text-red-500" : "text-white")
                        }
                      >
                        {t(`header.nav.${link.key}`)}
                      </NavLink>
                    </SheetClose>
                  ))}
                  <SheetClose asChild>
                    <Link to="/favorite" className="flex items-center justify-center gap-3">
                      <FaHeart className="text-2xl" />
                      {t("header.favorite")} ({favoriteCount})
                    </Link>
                  </SheetClose>
                  <SheetClose asChild>
                    <Link to="/cart" className="flex items-center justify-center gap-3">
                      <IoCartOutline className="text-2xl" />
                      {t("header.cart")} ({cartCount})
                    </Link>
                  </SheetClose>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </TooltipProvider>
    </header>
  )
}
