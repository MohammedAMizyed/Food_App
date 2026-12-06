import { useMemo, useState } from "react"
import { useTranslation } from "react-i18next"
import { FaHeart } from "react-icons/fa6"
import { FiCheck, FiSearch, FiShoppingCart, FiX } from "react-icons/fi"
import { Button } from "@/components/ui/button"
import Card from "@/components/Card"
import ConfirmClearButton from "@/components/ConfirmClearButton"
import UndoToast from "@/components/UndoToast"
import EmptyState from "@/components/EmptyState"
import PageHero from "@/components/PageHero"
import Reveal from "@/components/Reveal"
import SectionTitle from "@/components/SectionTitle"
import { cn } from "@/lib/utils"
import { useCart } from "@/store/useCart"
import { useFavorite } from "@/store/useFavorite"
import type { SavedMeal } from "@/types/meal"

const ALL = "All"
const REMOVE_ANIMATION_MS = 300

export default function Favorite() {
  const { t } = useTranslation()
  const { favoriteList, toggleFavorite, removeFromFavorite, clearFavorites } = useFavorite()
  const addToCart = useCart((state) => state.addToCart)

  const [query, setQuery] = useState("")
  const [category, setCategory] = useState(ALL)
  const [leaving, setLeaving] = useState<string[]>([])
  const [lastRemoved, setLastRemoved] = useState<SavedMeal | null>(null)
  const [allAdded, setAllAdded] = useState(false)

  const categories = useMemo(() => {
    const set = new Set(favoriteList.map((meal) => meal.category).filter(Boolean))
    return [ALL, ...(set as Set<string>)]
  }, [favoriteList])

  // If the selected category no longer exists (its last meal was removed), show all.
  const activeCategory = categories.includes(category) ? category : ALL

  const visible = favoriteList.filter(
    (meal) =>
      (activeCategory === ALL || meal.category === activeCategory) &&
      meal.title.toLowerCase().includes(query.trim().toLowerCase()),
  )

  /** Plays the exit animation first, then removes the meal from the store. */
  const handleRemove = (meal: SavedMeal) => {
    setLeaving((prev) => [...prev, meal.id])
    setTimeout(() => {
      removeFromFavorite(meal.id)
      setLeaving((prev) => prev.filter((id) => id !== meal.id))
      setLastRemoved(meal)
    }, REMOVE_ANIMATION_MS)
  }

  const handleUndo = () => {
    if (lastRemoved) toggleFavorite(lastRemoved)
    setLastRemoved(null)
  }

  const handleAddAll = () => {
    visible.forEach((meal) => addToCart(meal))
    setAllAdded(true)
    setTimeout(() => setAllAdded(false), 1500)
  }

  const handleClearAll = () => {
    clearFavorites()
    setLastRemoved(null)
  }

  return (
    <>
      <PageHero crumbs={[{ label: t("favorite.crumb") }]} />

      <div className="container mb-10 text-white">
        {favoriteList.length === 0 ? (
          <EmptyState message={t("favorite.empty")} />
        ) : (
          <>
            <SectionTitle title={t("favorite.title")} subtitle={t("favorite.subtitle")} className="my-12" />

            {/* Toolbar */}
            <div className="mb-8 animate-in fade-in slide-in-from-bottom-4 rounded-2xl border border-white/5 bg-[#1d1d1d] p-4 duration-500 sm:p-6">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex items-center gap-3">
                  <span className="flex size-12 animate-pulse items-center justify-center rounded-full bg-red-500/15 text-xl text-red-500">
                    <FaHeart />
                  </span>
                  <div>
                    <p className="text-2xl font-bold">
                      <span key={favoriteList.length} className="inline-block animate-in zoom-in-50">
                        {favoriteList.length}
                      </span>{" "}
                      {t("favorite.saved", { count: favoriteList.length })}
                    </p>
                    <p className="text-sm text-white/50">
                      {t("favorite.categories", { count: categories.length - 1 })}
                    </p>
                  </div>
                </div>

                <div className="relative w-full lg:max-w-xs">
                  <FiSearch className="absolute start-4 top-1/2 -translate-y-1/2 text-white/40" />
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={t("favorite.search")}
                    className="w-full rounded-full border border-white/10 bg-black/40 py-2.5 ps-11 pe-10 outline-none transition-all duration-200 placeholder:text-white/40 focus:border-red-500 focus:ring-2 focus:ring-red-500/30"
                  />
                  {query && (
                    <button
                      type="button"
                      aria-label={t("favorite.clearSearch")}
                      onClick={() => setQuery("")}
                      className="absolute end-3 top-1/2 -translate-y-1/2 cursor-pointer text-white/50 hover:text-white"
                    >
                      <FiX />
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap gap-2">
                  <Button
                    onClick={handleAddAll}
                    disabled={visible.length === 0}
                    className={cn(
                      "rounded-full border-2 px-5 transition-all duration-300 active:scale-95",
                      allAdded
                        ? "border-green-500 bg-green-500 text-white hover:bg-green-500"
                        : "border-white/80 bg-transparent text-white hover:border-red-500 hover:bg-red-500",
                    )}
                  >
                    {allAdded ? <FiCheck /> : <FiShoppingCart />}
                    {allAdded ? t("favorite.allAdded") : t("favorite.addAll")}
                  </Button>

                  <ConfirmClearButton onConfirm={handleClearAll} />
                </div>
              </div>

              {/* Category chips */}
              {categories.length > 2 && (
                <div className="mt-5 flex flex-wrap gap-2 border-t border-white/5 pt-5">
                  {categories.map((name) => (
                    <button
                      key={name}
                      type="button"
                      onClick={() => setCategory(name)}
                      aria-pressed={activeCategory === name}
                      className={cn(
                        "cursor-pointer rounded-full border px-4 py-1.5 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5",
                        activeCategory === name
                          ? "border-red-500 bg-red-500 text-white shadow-lg shadow-red-900/40"
                          : "border-white/15 text-white/70 hover:border-white/40 hover:text-white",
                      )}
                    >
                      {name === ALL ? t("favorite.all") : name}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Grid */}
            {visible.length === 0 ? (
              <div className="animate-in fade-in py-16 text-center text-white/60">
                <FiSearch className="mx-auto mb-3 text-4xl" />
                <p className="text-lg">{t("favorite.noMatch")}</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {visible.map((meal, i) => (
                  <Reveal key={meal.id} delay={(i % 4) * 100}>
                    <div
                      className={cn(
                        "h-full transition-all ease-in",
                        leaving.includes(meal.id) && "pointer-events-none scale-90 -rotate-2 opacity-0",
                      )}
                      style={{ transitionDuration: `${REMOVE_ANIMATION_MS}ms` }}
                    >
                      <Card {...meal} onFavoriteToggle={() => handleRemove(meal)} />
                    </div>
                  </Reveal>
                ))}
              </div>
            )}
          </>
        )}
      </div>

      {lastRemoved && (
        <UndoToast
          img={lastRemoved.img}
          title={lastRemoved.title}
          message={t("favorite.removed")}
          onUndo={handleUndo}
          onClose={() => setLastRemoved(null)}
        />
      )}
    </>
  )
}
