import { Loader2 } from "lucide-react"
import { useTranslation } from "react-i18next"
import { cn } from "@/lib/utils"

export default function Loader({ className }: { className?: string }) {
  const { t } = useTranslation()
  return (
    <div className={cn("flex w-full justify-center py-10 text-white", className)}>
      <Loader2 className="size-12 animate-spin" aria-label={t("common.loading")} />
    </div>
  )
}
