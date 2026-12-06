import { Link } from "react-router-dom"
import { useTranslation } from "react-i18next"
import { FaStar } from "react-icons/fa6"
import { FiArrowRight, FiAward, FiClock, FiFeather, FiRefreshCw, FiShoppingBag, FiSmile, FiTruck } from "react-icons/fi"
import { GiCook } from "react-icons/gi"
import { IoCartOutline } from "react-icons/io5"
import { RiDoubleQuotesL } from "react-icons/ri"
import { Button } from "@/components/ui/button"
import CarouselFood from "@/components/CarouselFood"
import FavoriteButton from "@/components/FavoriteButton"
import Landing from "@/components/Landing"
import Loader from "@/components/Loader"
import Reveal from "@/components/Reveal"
import SectionTitle from "@/components/SectionTitle"
import { useCategories } from "@/hooks/useCategories"
import { useRandomMeal } from "@/hooks/useRandomMeal"
import { cn } from "@/lib/utils"
import { useCart } from "@/store/useCart"
import background from "@/assets/background.png"

const features = [
  { key: "fresh", icon: FiFeather },
  { key: "delivery", icon: FiTruck },
  { key: "chefs", icon: GiCook },
  { key: "easy", icon: FiClock },
]

const featured = ["chicken", "cake"]

const steps = [
  { key: "choose", icon: FiShoppingBag },
  { key: "order", icon: IoCartOutline },
  { key: "enjoy", icon: FiSmile },
]

type Testimonial = { name: string; role: string; text: string }

/* ---------- Sections ---------- */

function Features() {
  const { t } = useTranslation()
  return (
    <section className="relative z-10 container -mt-16 sm:-mt-20">
      <div className="grid grid-cols-2 gap-3 rounded-3xl border border-white/10 bg-[#1d1d1d]/90 p-4 shadow-2xl shadow-black/50 backdrop-blur-md sm:gap-6 sm:p-6 lg:grid-cols-4">
        {features.map(({ key, icon: Icon }, i) => (
          <Reveal key={key} delay={i * 100}>
            <div className="group flex flex-col items-center gap-3 rounded-2xl p-3 text-center text-white transition-colors duration-300 hover:bg-white/5 sm:flex-row sm:text-start">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-red-500/15 text-2xl text-red-500 transition-all duration-300 group-hover:-translate-y-1 group-hover:bg-red-500 group-hover:text-white">
                <Icon />
              </span>
              <div>
                <h3 className="font-semibold">{t(`home.features.${key}.title`)}</h3>
                <p className="text-sm text-white/55">{t(`home.features.${key}.text`)}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function Categories() {
  const { t } = useTranslation()
  const { data: categories, isPending } = useCategories()

  return (
    <section className="container py-20">
      <Reveal>
        <SectionTitle
          title={t("home.categories.title")}
          subtitle={t("home.categories.subtitle")}
          className="mb-12"
        />
      </Reveal>

      {isPending ? (
        <Loader />
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {categories?.slice(0, 8).map((category, i) => (
            <Reveal key={category.idCategory} delay={(i % 4) * 100}>
              <Link
                to={`/shop?category=${encodeURIComponent(category.strCategory)}`}
                className="group relative flex aspect-square flex-col items-center justify-center gap-3 overflow-hidden rounded-3xl border border-white/5 bg-[#1d1d1d] p-4 text-white transition-all duration-300 hover:-translate-y-1.5 hover:border-red-500/40 hover:shadow-xl hover:shadow-red-900/30"
              >
                <span className="absolute inset-0 scale-0 rounded-full bg-red-500/10 transition-transform duration-500 group-hover:scale-150" />
                <img
                  src={category.strCategoryThumb}
                  alt=""
                  loading="lazy"
                  className="relative w-3/4 object-contain drop-shadow-xl transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6"
                />
                <span className="relative text-lg font-semibold">{category.strCategory}</span>
              </Link>
            </Reveal>
          ))}
        </div>
      )}

      <Reveal className="mt-8 text-center">
        <Link
          to="/shop"
          className="group inline-flex items-center gap-2 font-semibold text-white underline-offset-8 transition-colors hover:text-red-400 hover:underline"
        >
          {t("home.categories.viewAll")}
          <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
        </Link>
      </Reveal>
    </section>
  )
}

function MostSelling() {
  const { t } = useTranslation()
  return (
    <section>
      <div className="relative">
        <img
          className="absolute h-[150px] w-full select-none object-cover sm:h-[200px]"
          src={background}
          alt=""
        />
        <Reveal className="relative pt-10">
          <SectionTitle title={t("home.mostSelling")} />
        </Reveal>
      </div>
      <div className="mt-[90px] sm:mt-[110px]">
        {featured.map((search) => (
          <Reveal key={search}>
            <CarouselFood search={search} title={t(`home.featured.${search}`)} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function HowItWorks() {
  const { t } = useTranslation()
  return (
    <section className="container py-20">
      <Reveal>
        <SectionTitle title={t("home.steps.title")} subtitle={t("home.steps.subtitle")} className="mb-14" />
      </Reveal>

      <div className="relative grid gap-10 sm:grid-cols-3">
        {/* dashed connector line behind the steps */}
        <span className="absolute inset-x-[16%] top-10 hidden border-t-2 border-dashed border-white/15 sm:block" />

        {steps.map(({ key, icon: Icon }, i) => (
          <Reveal key={key} delay={i * 150}>
            <div className="group relative flex flex-col items-center text-center text-white">
              <div className="relative mb-6">
                <span className="flex size-20 items-center justify-center rounded-full border-2 border-red-500/40 bg-[#1d1d1d] text-3xl text-red-500 transition-all duration-500 group-hover:rotate-[360deg] group-hover:border-red-500 group-hover:bg-red-500 group-hover:text-white">
                  <Icon />
                </span>
                <span className="absolute -end-1 -top-1 flex size-8 items-center justify-center rounded-full bg-white text-sm font-bold text-black">
                  {i + 1}
                </span>
              </div>
              <h3 className="mb-2 text-xl font-semibold">{t(`home.steps.${key}.title`)}</h3>
              <p className="max-w-xs text-white/60">{t(`home.steps.${key}.text`)}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function ChefPick() {
  const { t } = useTranslation()
  const { data: meal, isPending, isFetching, refetch } = useRandomMeal()
  const addToCart = useCart((state) => state.addToCart)

  if (isPending) return <Loader className="py-20" />
  if (!meal) return null

  const saved = {
    id: meal.idMeal,
    title: meal.strMeal,
    img: meal.strMealThumb,
    category: meal.strCategory,
    from: meal.strArea,
  }

  return (
    <section className="container py-10">
      <Reveal>
        <div className="relative grid overflow-hidden rounded-3xl border border-white/5 bg-[#1d1d1d] lg:grid-cols-2">
          {/* glow */}
          <span className="pointer-events-none absolute -end-32 -top-32 size-80 rounded-full bg-red-600/20 blur-3xl" />

          <div className="group relative h-[320px] overflow-hidden lg:h-auto">
            <img
              key={meal.idMeal}
              src={meal.strMealThumb}
              alt={meal.strMeal}
              className={cn(
                "size-full animate-in fade-in zoom-in-110 object-cover duration-700 transition-transform group-hover:scale-105",
                isFetching && "opacity-50",
              )}
            />
            <FavoriteButton meal={saved} />
          </div>

          <div key={meal.idMeal} className="relative flex animate-in fade-in slide-in-from-bottom-4 flex-col justify-center gap-4 p-6 text-white duration-700 sm:p-10">
            <span className="flex w-fit items-center gap-2 rounded-full bg-red-500/15 px-4 py-1.5 text-sm font-semibold text-red-400">
              <FiAward /> {t("home.chefPick.badge")}
            </span>
            <p className="text-white/50">{t("home.chefPick.title")}</p>
            <h2 className="secondaryFont text-[32px] leading-tight sm:text-[44px]">{meal.strMeal}</h2>
            <div className="flex flex-wrap gap-2 text-sm">
              <span className="rounded-full bg-white/5 px-3 py-1">{meal.strCategory}</span>
              <span className="rounded-full bg-red-500/10 px-3 py-1 text-red-400">{meal.strArea}</span>
            </div>
            <p dir="ltr" className="line-clamp-3 text-start text-white/65">
              {meal.strInstructions}
            </p>

            <div className="mt-2 flex flex-wrap gap-3">
              <Button asChild variant="destructive" className="rounded-full px-6">
                <Link to={`/meal/${meal.idMeal}`}>{t("home.chefPick.viewRecipe")}</Link>
              </Button>
              <Button
                onClick={() => addToCart(saved)}
                className="rounded-full border-2 border-white/80 bg-transparent px-6 text-white transition-transform hover:border-red-500 hover:bg-red-500 active:scale-95"
              >
                <IoCartOutline /> {t("common.addToCart")}
              </Button>
              <Button
                variant="ghost"
                onClick={() => refetch()}
                disabled={isFetching}
                className="rounded-full text-white/70 hover:bg-white/10 hover:text-white"
              >
                <FiRefreshCw className={cn(isFetching && "animate-spin")} />
                {t("home.chefPick.another")}
              </Button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}

function Testimonials() {
  const { t } = useTranslation()
  const items = t("home.testimonials.items", { returnObjects: true }) as Testimonial[]

  return (
    <section className="container py-20">
      <Reveal>
        <SectionTitle
          title={t("home.testimonials.title")}
          subtitle={t("home.testimonials.subtitle")}
          className="mb-12"
        />
      </Reveal>

      <div className="grid gap-6 md:grid-cols-3">
        {items.map((item, i) => (
          <Reveal key={item.name} delay={i * 120}>
            <figure className="group relative h-full rounded-3xl border border-white/5 bg-[#1d1d1d] p-6 text-white transition-all duration-300 hover:-translate-y-2 hover:border-red-500/40 hover:shadow-xl hover:shadow-red-900/20">
              <RiDoubleQuotesL className="absolute end-6 top-6 text-5xl text-red-500/20 transition-colors duration-300 group-hover:text-red-500/50 rtl:-scale-x-100" />
              <div className="mb-4 flex gap-1 text-yellow-400">
                {Array.from({ length: 5 }, (_, s) => (
                  <FaStar key={s} />
                ))}
              </div>
              <blockquote className="mb-6 leading-relaxed text-white/75">{item.text}</blockquote>
              <figcaption className="flex items-center gap-3">
                <span className="flex size-11 items-center justify-center rounded-full bg-linear-to-br from-red-500 to-red-800 font-bold">
                  {item.name.charAt(0)}
                </span>
                <span>
                  <span className="block font-semibold">{item.name}</span>
                  <span className="text-sm text-white/50">{item.role}</span>
                </span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Landing />
      <Features />
      <Categories />
      <MostSelling />
      <HowItWorks />
      <ChefPick />
      <Testimonials />
    </>
  )
}
