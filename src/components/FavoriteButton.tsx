import { FaHeart } from "react-icons/fa6"
import { useTranslation } from "react-i18next"
import { cn } from "@/lib/utils"
import { useFavorite } from "@/store/useFavorite"
import type { SavedMeal } from "@/types/meal"

type Props = {
  meal: SavedMeal
  /** Overrides the default toggle (e.g. to animate a removal first). */
  onToggle?: () => void
}

export default function FavoriteButton({ meal, onToggle }: Props) {
  const { t } = useTranslation()
  const { toggleFavorite, isFavorite } = useFavorite()
  const active = isFavorite(meal.id)

  return (
    <button
      type="button"
      onClick={onToggle ?? (() => toggleFavorite(meal))}
      aria-label={active ? t("common.removeFavorite") : t("common.addFavorite")}
      aria-pressed={active}
      className={cn(
        "absolute start-4 top-4 z-10 flex size-11 cursor-pointer items-center justify-center rounded-full border-2 text-lg shadow-md transition-all duration-200 hover:scale-110 active:scale-90",
        active
          ? "border-red-500 bg-red-500 text-white"
          : "border-[#D6282880] bg-white text-red-500",
      )}
    >
      <FaHeart />
    </button>
  )
}
