import { Link } from "react-router-dom"
import { useTranslation } from "react-i18next"
import landingImg from "@/assets/41e8bda7a34a0afed94adb44b40d68910d5ddcf0.jpg"
import { Button } from "@/components/ui/button"

export default function Landing() {
  const { t } = useTranslation()
  return (
    <section className="relative h-screen overflow-hidden lg:h-200">
      <img
        className="size-full animate-[zoom-out_8s_ease-out_forwards] object-cover"
        src={landingImg}
        alt=""
      />
      <div className="absolute inset-0 bg-black/65" />
      <div className="container absolute top-1/2 left-1/2 w-full -translate-x-1/2 -translate-y-1/2 text-center text-white">
        <h1 className="secondaryFont m-auto max-w-325 animate-in fade-in slide-in-from-bottom-8 text-[30px] font-bold duration-1000 sm:max-w-[640px] lg:max-w-325 lg:text-[86px]">
          {t("landing.title")}
        </h1>
        <p className="m-auto max-w-240 animate-in fade-in slide-in-from-bottom-8 fill-mode-both text-[20px] font-medium delay-300 duration-1000">
          {t("landing.text")}
        </p>
        <Button
          asChild
          variant="destructive"
          className="mt-10 animate-in fade-in zoom-in-90 fill-mode-both rounded-4xl border-2 border-[#e67e7e] bg-[#D62828] text-[18px] font-medium text-white transition-transform delay-500 duration-1000 hover:scale-105 sm:text-[20px]"
        >
          <Link to="/shop">{t("landing.cta")}</Link>
        </Button>
      </div>
    </section>
  )
}
