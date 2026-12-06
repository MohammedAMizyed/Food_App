import { useSearchParams } from "react-router-dom"
import { useTranslation } from "react-i18next"
import Card from "@/components/Card"
import CarouselCategories from "@/components/CarouselCategories"
import Loader from "@/components/Loader"
import PageHero from "@/components/PageHero"
import Reveal from "@/components/Reveal"
import SectionTitle from "@/components/SectionTitle"
import { useCategorySearch } from "@/hooks/useCategorySearch"
import backgroundImg from "@/assets/background.png"

const DEFAULT_CATEGORY = "Beef"

export default function Shop() {
  const { t } = useTranslation()
  // The selected category lives in the URL (?category=...) so it can be linked to.
  const [params, setParams] = useSearchParams()
  const selected = params.get("category") ?? DEFAULT_CATEGORY
  const setSelected = (category: string) => setParams({ category }, { replace: true })

  const { data: meals, isPending } = useCategorySearch(selected)

  return (
    <>
      <PageHero crumbs={[{ label: t("shop.crumb") }]} />

      <section className="relative">
        <img
          className="absolute h-[200px] w-full select-none object-cover sm:h-[450px]"
          src={backgroundImg}
          alt=""
        />
        <div className="relative container pt-10">
          <SectionTitle title={t("shop.byCategory")} className="mb-14" />
          <CarouselCategories className="lg:px-20" selected={selected} onSelect={setSelected} />
        </div>
      </section>

      <section className="container mt-16">
        {isPending ? (
          <Loader />
        ) : (
          <div key={selected} className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {meals?.map((meal, i) => (
              <Reveal key={meal.idMeal} delay={(i % 4) * 100}>
                <Card
                  id={meal.idMeal}
                  title={meal.strMeal}
                  img={meal.strMealThumb}
                  category={selected}
                />
              </Reveal>
            ))}
          </div>
        )}
      </section>
    </>
  )
}
