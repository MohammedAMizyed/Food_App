import { useParams } from "react-router-dom"
import { useTranslation } from "react-i18next"
import { FiExternalLink, FiMapPin, FiYoutube } from "react-icons/fi"
import { IoCartOutline } from "react-icons/io5"
import { Button } from "@/components/ui/button"
import EmptyState from "@/components/EmptyState"
import FavoriteButton from "@/components/FavoriteButton"
import Loader from "@/components/Loader"
import PageHero from "@/components/PageHero"
import SectionTitle from "@/components/SectionTitle"
import { useMeal } from "@/hooks/useMeal"
import { getIngredients } from "@/lib/api"
import { useCart } from "@/store/useCart"

export default function Meal() {
  const { t } = useTranslation()
  const { id } = useParams<{ id: string }>()
  const { data: meal, isPending, isError } = useMeal(id)
  const addToCart = useCart((state) => state.addToCart)
  const shopCrumb = { label: t("shop.crumb"), to: "/shop" }

  if (isPending) {
    return (
      <>
        <PageHero crumbs={[shopCrumb, { label: "..." }]} />
        <Loader className="py-20" />
      </>
    )
  }

  if (isError || !meal) {
    return (
      <>
        <PageHero crumbs={[shopCrumb, { label: t("meal.notFoundCrumb") }]} />
        <EmptyState message={t("meal.notFound")} />
      </>
    )
  }

  const saved = {
    id: meal.idMeal,
    title: meal.strMeal,
    img: meal.strMealThumb,
    category: meal.strCategory,
    from: meal.strArea,
  }
  const ingredients = getIngredients(meal)

  return (
    <>
      <PageHero crumbs={[shopCrumb, { label: meal.strMeal.toUpperCase() }]} />

      <SectionTitle title={meal.strMeal} subtitle={meal.strCategory} className="my-12" />

      <div className="container grid animate-in fade-in slide-in-from-bottom-6 gap-10 text-white duration-700 lg:grid-cols-[2fr_3fr]">
        <div>
          <div className="relative overflow-hidden rounded-2xl">
            <img
              className="w-full select-none object-cover transition-transform duration-700 hover:scale-105"
              src={meal.strMealThumb}
              alt={meal.strMeal}
            />
            <FavoriteButton meal={saved} />
          </div>

          <div className="mt-6 rounded-2xl bg-[#1d1d1d] p-5">
            <h3 className="mb-3 text-2xl font-semibold">{t("meal.ingredients")}</h3>
            {/* Ingredient names come from the API in English */}
            <ul dir="ltr" className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {ingredients.map(({ ingredient, measure }) => (
                <li
                  key={ingredient}
                  className="flex justify-between gap-2 border-b border-white/10 py-1"
                >
                  <span>{ingredient}</span>
                  <span className="text-white/60">{measure}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div>
          <p className="mb-4 flex items-center gap-2 text-lg">
            <FiMapPin className="text-red-500" />
            {t("common.from")} <span className="font-bold text-red-500">{meal.strArea}</span>
          </p>

          <h3 className="mb-3 text-2xl font-semibold">{t("meal.instructions")}</h3>
          <p dir="ltr" className="text-start leading-relaxed whitespace-pre-line text-white/80">
            {meal.strInstructions}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button
              variant="destructive"
              onClick={() => addToCart(saved)}
              className="rounded-xl px-6 text-lg transition-transform active:scale-95"
            >
              <IoCartOutline /> {t("common.addToCart")}
            </Button>
            {meal.strYoutube && (
              <Button asChild variant="outline" className="rounded-xl bg-transparent text-white">
                <a href={meal.strYoutube} target="_blank" rel="noreferrer">
                  <FiYoutube /> {t("meal.watchVideo")}
                </a>
              </Button>
            )}
            {meal.strSource && (
              <Button asChild variant="link" className="text-white">
                <a href={meal.strSource} target="_blank" rel="noreferrer">
                  {t("meal.source")} <FiExternalLink />
                </a>
              </Button>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
