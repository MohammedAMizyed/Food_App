import { useState } from "react"
import { useTranslation } from "react-i18next"
import { FiTrash2 } from "react-icons/fi"
import { Button } from "@/components/ui/button"

/** "Clear all" button that asks for confirmation inline before acting. */
export default function ConfirmClearButton({ onConfirm }: { onConfirm: () => void }) {
  const { t } = useTranslation()
  const [confirming, setConfirming] = useState(false)

  if (!confirming) {
    return (
      <Button
        variant="ghost"
        onClick={() => setConfirming(true)}
        className="rounded-full text-white/70 hover:bg-red-500/10 hover:text-red-400"
      >
        <FiTrash2 /> {t("common.clearAll")}
      </Button>
    )
  }

  return (
    <div className="flex animate-in fade-in zoom-in-95 items-center gap-2 rounded-full bg-red-500/10 py-1 ps-4 pe-1 text-white duration-200">
      <span className="text-sm">{t("common.sure")}</span>
      <Button
        size="sm"
        variant="destructive"
        className="rounded-full"
        onClick={() => {
          onConfirm()
          setConfirming(false)
        }}
      >
        {t("common.yesClear")}
      </Button>
      <Button
        size="sm"
        variant="ghost"
        className="rounded-full text-white hover:bg-white/10 hover:text-white"
        onClick={() => setConfirming(false)}
      >
        {t("common.cancel")}
      </Button>
    </div>
  )
}
