import { Link } from "react-router-dom"
import { useTranslation } from "react-i18next"
import { Button } from "@/components/ui/button"

type Props = {
  message: string
  actionLabel?: string
  actionTo?: string
}

export default function EmptyState({ message, actionLabel, actionTo = "/shop" }: Props) {
  const { t } = useTranslation()
  return (
    <div className="my-30 animate-in fade-in zoom-in-95 text-center text-white duration-500">
      <h2 className="secondaryFont text-[32px] font-medium sm:text-[54px]">{message}</h2>
      <Button
        asChild
        variant="destructive"
        className="mt-5 rounded-[26px] border-2 px-10 text-[20px] font-medium transition-transform hover:scale-105"
      >
        <Link to={actionTo}>{actionLabel ?? t("common.returnToShop")}</Link>
      </Button>
    </div>
  )
}
