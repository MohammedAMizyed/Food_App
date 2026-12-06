import { useState } from "react"
import { Link } from "react-router-dom"
import { useTranslation } from "react-i18next"
import { IoCartOutline, IoCheckmark } from "react-icons/io5"
import { FiArrowUpRight, FiMapPin } from "react-icons/fi"
import FavoriteButton from "./FavoriteButton"
import { cn } from "@/lib/utils"
import { useCart } from "@/store/useCart"
import type { SavedMeal } from "@/types/meal"

type Props = SavedMeal & {
  /** Called instead of the default favorite toggle when provided. */
  onFavoriteToggle?: () => void
}

export default function Card({ onFavoriteToggle, ...meal }: Props) {
  const { id, title, img, category, from } = meal
  const { t } = useTranslation()
  const addToCart = useCart((state) => state.addToCart)
  const [added, setAdded] = useState(false)

  const handleAdd = () => {
    addToCart(meal)
    setAdded(true)
    setTimeout(() => setAdded(false), 1200)
  }

  return (
    <article className="group relative flex h-full select-none flex-col overflow-hidden rounded-2xl border border-white/5 bg-[#1D1D1D] shadow-lg shadow-black/40 transition-all duration-300 hover:-translate-y-1.5 hover:border-red-500/40 hover:shadow-red-900/30">
      {/* Image */}
      <div className="relative h-[240px] overflow-hidden">
        <img
          className="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
          src={img}
          alt={title}
          loading="lazy"
        />
        <div className="absolute inset-0 bg-linear-to-t from-[#1D1D1D] via-black/10 to-transparent" />

        <FavoriteButton meal={meal} onToggle={onFavoriteToggle} />

        {category && (
          <span className="absolute end-4 top-4 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold tracking-wide text-white uppercase backdrop-blur-sm">
            {category}
          </span>
        )}

        <Link
          to={`/meal/${id}`}
          aria-label={t("common.view", { title })}
          className="absolute end-4 bottom-4 flex size-10 translate-y-3 items-center justify-center rounded-full bg-white text-black opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 hover:bg-red-500 hover:text-white"
        >
          <FiArrowUpRight className="text-xl rtl:-scale-x-100" />
        </Link>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col gap-3 p-4">
        <Link to={`/meal/${id}`}>
          <h3 className="line-clamp-2 text-[20px] leading-tight font-semibold text-white transition-colors duration-200 group-hover:text-red-400">
            {title}
          </h3>
        </Link>

        {from && (
          <p className="flex items-center gap-2 text-sm text-white/60">
            <FiMapPin className="text-red-500" />
            {t("common.cuisine", { place: from })}
          </p>
        )}

        <button
          type="button"
          onClick={handleAdd}
          className={cn(
            "mt-auto flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border-2 py-2.5 font-semibold transition-all duration-300 active:scale-95",
            added
              ? "border-green-500 bg-green-500 text-white"
              : "border-white/80 text-white hover:border-red-500 hover:bg-red-500",
          )}
        >
          {added ? (
            <>
              <IoCheckmark className="text-xl" /> {t("common.added")}
            </>
          ) : (
            <>
              <IoCartOutline className="text-xl" /> {t("common.addToCart")}
            </>
          )}
        </button>
      </div>
    </article>
  )
}
