import { Link } from "react-router-dom"
import { useTranslation } from "react-i18next"
import { FaStar } from "react-icons/fa6"
import { FiArrowRight } from "react-icons/fi"
import landingImg from "@/assets/41e8bda7a34a0afed94adb44b40d68910d5ddcf0.jpg"
import { Button } from "@/components/ui/button"

export default function Landing() {
  const { t } = useTranslation()

  const stats = [
    { value: "4.9", label: t("landing.rating"), star: true },
    { value: "300+", label: t("landing.recipes") },
    { value: "25+", label: t("landing.cuisines") },
  ]

  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden lg:min-h-200">
      {/* Background */}
      <img
        className="absolute inset-0 size-full animate-[zoom-out_8s_ease-out_forwards] object-cover"
        src={landingImg}
        alt=""
      />
      <div className="absolute inset-0 bg-linear-to-b from-black/80 via-black/55 to-black" />
      {/* soft red glow */}
      <span className="pointer-events-none absolute top-1/3 left-1/2 size-[420px] -translate-x-1/2 rounded-full bg-red-600/25 blur-[120px]" />

      <div className="relative container flex w-full flex-col items-center pt-28 pb-28 text-center text-white sm:pb-32">
        {/* Badge */}
        <span className="mb-6 inline-flex animate-in fade-in slide-in-from-top-4 items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-sm font-medium backdrop-blur-md duration-700">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-red-500 opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-red-500" />
          </span>
          {t("landing.badge")}
        </span>

        <h1 className="secondaryFont max-w-325 animate-in fade-in slide-in-from-bottom-8 text-[38px] leading-[1.15] font-bold duration-1000 sm:text-6xl lg:text-[86px]">
          {t("landing.title")}
        </h1>

        <span className="my-6 h-1 w-16 animate-in zoom-in-0 fill-mode-both rounded-full bg-red-500 delay-300 duration-700" />

        <p className="max-w-xl animate-in fade-in slide-in-from-bottom-8 fill-mode-both text-base leading-relaxed text-white/80 delay-300 duration-1000 sm:text-xl lg:max-w-240">
          {t("landing.text")}
        </p>

        {/* Actions */}
        <div className="mt-9 flex w-full max-w-xs animate-in fade-in zoom-in-95 fill-mode-both flex-col gap-3 delay-500 duration-1000 sm:max-w-none sm:flex-row sm:justify-center">
          <Button
            asChild
            variant="destructive"
            className="group h-12 rounded-full bg-[#D62828] px-8 text-base font-semibold text-white shadow-lg shadow-red-900/50 transition-transform hover:scale-105 sm:text-lg"
          >
            <Link to="/shop">
              {t("landing.cta")}
              <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            className="h-12 rounded-full border-white/40 bg-white/5 px-8 text-base font-semibold text-white backdrop-blur-md hover:bg-white hover:text-black sm:text-lg"
          >
            <Link to="/about">{t("landing.secondary")}</Link>
          </Button>
        </div>

        {/* Stats */}
        <dl className="mt-10 grid w-full max-w-md animate-in fade-in slide-in-from-bottom-4 fill-mode-both grid-cols-3 divide-x divide-white/15 rounded-2xl border border-white/10 bg-black/30 py-4 backdrop-blur-md delay-700 duration-1000 rtl:divide-x-reverse">
          {stats.map((stat) => (
            <div key={stat.label} className="px-2">
              <dt className="sr-only">{stat.label}</dt>
              <dd className="flex items-center justify-center gap-1 text-xl font-bold sm:text-2xl">
                {stat.value}
                {stat.star && <FaStar className="text-base text-yellow-400" />}
              </dd>
              <dd aria-hidden className="text-xs text-white/60 sm:text-sm">
                {stat.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
