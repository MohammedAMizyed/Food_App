import { useEffect, useRef, useState } from "react"
import { Link } from "react-router-dom"
import { useTranslation } from "react-i18next"
import { FiAward, FiHeart, FiTruck, FiUsers } from "react-icons/fi"
import { GiCook } from "react-icons/gi"
import { Button } from "@/components/ui/button"
import PageHero from "@/components/PageHero"
import Reveal from "@/components/Reveal"
import SectionTitle from "@/components/SectionTitle"
import storyImg from "@/assets/41e8bda7a34a0afed94adb44b40d68910d5ddcf0.jpg"
import ctaImg from "@/assets/747ba988e9e46d6503b1af4251a66afb588478fb.jpg"
import background from "@/assets/background.png"

const stats = [
  { value: 300, suffix: "+", key: "recipes" },
  { value: 25, suffix: "+", key: "cuisines" },
  { value: 12, suffix: "K", key: "customers" },
  { value: 10, suffix: "", key: "years" },
]

const values = [
  {
    icon: GiCook,
    key: "chefs",
  },
  {
    icon: FiHeart,
    key: "love",
  },
  {
    icon: FiTruck,
    key: "delivery",
  },
  {
    icon: FiAward,
    key: "quality",
  },
]

/** Counts from 0 up to `to` once the number scrolls into view. */
function CountUp({ to, duration = 1500 }: { to: number; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [value, setValue] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    let frame = 0
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      const start = performance.now()
      const tick = (now: number) => {
        const progress = Math.min((now - start) / duration, 1)
        setValue(Math.round(to * (1 - Math.pow(1 - progress, 3))))
        if (progress < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    })
    observer.observe(el)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [to, duration])

  return <span ref={ref}>{value}</span>
}

export default function About() {
  const { t } = useTranslation()
  return (
    <>
      <PageHero crumbs={[{ label: t("about.crumb") }]} />

      {/* Story */}
      <section className="container grid items-center gap-12 py-20 text-white lg:grid-cols-2">
        <Reveal className="relative">
          <div className="group overflow-hidden rounded-3xl">
            <img
              src={storyImg}
              alt={t("about.imageAlt")}
              className="h-[420px] w-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
          </div>
          <div className="absolute -end-4 -bottom-6 hidden rounded-2xl bg-[#D62828] px-6 py-4 shadow-xl shadow-red-900/40 sm:block">
            <p className="secondaryFont text-4xl">10+</p>
            <p className="text-sm font-medium">{t("about.years")}</p>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <p className="mb-2 font-medium tracking-widest text-red-500">{t("about.storyLabel")}</p>
          <h2 className="secondaryFont mb-6 text-[34px] leading-tight sm:text-[48px]">
            {t("about.storyTitle")}
          </h2>
          <p className="mb-4 leading-relaxed text-white/75">
            {t("about.story1")}
          </p>
          <p className="mb-8 leading-relaxed text-white/75">
            {t("about.story2")}
          </p>
          <Button
            asChild
            variant="destructive"
            className="rounded-full border-2 border-[#e67e7e] px-8 text-lg transition-transform hover:scale-105"
          >
            <Link to="/shop">{t("about.exploreMenu")}</Link>
          </Button>
        </Reveal>
      </section>

      {/* Stats */}
      <section className="relative overflow-hidden py-16">
        <img src={background} alt="" className="absolute inset-0 size-full object-cover" />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative container grid grid-cols-2 gap-8 text-center text-white lg:grid-cols-4">
          {stats.map((stat, i) => (
            <Reveal key={stat.key} delay={i * 100}>
              <p className="secondaryFont text-[44px] text-red-500 sm:text-[60px]">
                <CountUp to={stat.value} />
                {stat.suffix}
              </p>
              <p className="text-lg font-medium">{t(`about.stats.${stat.key}`)}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="container py-20">
        <SectionTitle title={t("about.whyTitle")} subtitle={t("about.whySubtitle")} className="mb-12" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map(({ icon: Icon, key }, i) => (
            <Reveal key={key} delay={i * 100}>
              <div className="group h-full rounded-2xl border border-white/5 bg-[#1d1d1d] p-6 text-white transition-all duration-300 hover:-translate-y-2 hover:border-red-500/40 hover:shadow-xl hover:shadow-red-900/20">
                <div className="mb-5 flex size-14 items-center justify-center rounded-2xl bg-red-500/10 text-3xl text-red-500 transition-all duration-300 group-hover:rotate-6 rtl:group-hover:-rotate-6 group-hover:bg-red-500 group-hover:text-white">
                  <Icon />
                </div>
                <h3 className="mb-2 text-xl font-semibold">{t(`about.values.${key}.title`)}</h3>
                <p className="text-white/65">{t(`about.values.${key}.text`)}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container pb-10">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl">
            <img src={ctaImg} alt="" className="absolute inset-0 size-full object-cover" />
            <div className="absolute inset-0 bg-linear-to-r from-black/90 to-black/40 rtl:bg-linear-to-l" />
            <div className="relative flex flex-col items-start gap-5 p-8 text-white sm:p-14">
              <FiUsers className="text-4xl text-red-500" />
              <h2 className="secondaryFont max-w-xl text-[30px] leading-tight sm:text-[44px]">
                {t("about.ctaTitle")}
              </h2>
              <div className="flex flex-wrap gap-3">
                <Button asChild variant="destructive" className="rounded-full px-8 text-lg">
                  <Link to="/shop">{t("about.orderNow")}</Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="rounded-full bg-transparent px-8 text-lg text-white"
                >
                  <Link to="/contact">{t("about.contactUs")}</Link>
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  )
}
