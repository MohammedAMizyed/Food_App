import { Fragment } from "react"
import { Link } from "react-router-dom"
import { useTranslation } from "react-i18next"
import defaultBackground from "@/assets/747ba988e9e46d6503b1af4251a66afb588478fb.jpg"
import { cn } from "@/lib/utils"

type Crumb = { label: string; to?: string }

type Props = {
  /** Breadcrumb trail shown after "HOME". The last item is the current page. */
  crumbs: Crumb[]
  image?: string
  className?: string
}

export default function PageHero({ crumbs, image = defaultBackground, className }: Props) {
  const { t } = useTranslation()
  return (
    <div className={cn("relative h-[400px] overflow-hidden sm:h-[483px]", className)}>
      <img
        className="size-full animate-[zoom-out_6s_ease-out_forwards] select-none object-cover"
        src={image}
        alt=""
      />
      <div className="absolute inset-0 bg-black/70" />

      <nav
        aria-label={t("common.breadcrumb")}
        className="container absolute top-1/2 left-1/2 w-full -translate-x-1/2 animate-in fade-in slide-in-from-bottom-4 text-center text-[24px] font-medium text-white/50 duration-700 sm:text-[32px]"
      >
        <Link to="/" className="text-white duration-200 hover:text-red-400">
          {t("common.home")}
        </Link>
        {crumbs.map((crumb, i) => {
          const isLast = i === crumbs.length - 1
          return (
            <Fragment key={crumb.label}>
              <span> - </span>
              {crumb.to && !isLast ? (
                <Link to={crumb.to} className="duration-200 hover:text-white">
                  {crumb.label}
                </Link>
              ) : (
                <span aria-current="page">{crumb.label}</span>
              )}
            </Fragment>
          )
        })}
      </nav>
    </div>
  )
}
