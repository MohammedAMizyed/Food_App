import { useEffect, useRef } from "react"
import { useTranslation } from "react-i18next"
import { Button } from "@/components/ui/button"

type Props = {
  /** Thumbnail of the removed item. */
  img?: string
  title: string
  message: string
  onUndo: () => void
  onClose: () => void
  /** Auto-hide delay in ms. */
  duration?: number
}

/** Bottom toast offering to undo a removal. Hides itself after `duration`. */
export default function UndoToast({ img, title, message, onUndo, onClose, duration = 5000 }: Props) {
  const { t } = useTranslation()

  // Keep the latest onClose without restarting the timer on every parent render.
  const closeRef = useRef(onClose)
  useEffect(() => {
    closeRef.current = onClose
  })

  useEffect(() => {
    const timer = setTimeout(() => closeRef.current(), duration)
    return () => clearTimeout(timer)
  }, [title, duration])

  return (
    <div
      role="status"
      className="fixed bottom-6 left-1/2 z-50 flex w-[calc(100%-2rem)] max-w-md -translate-x-1/2 animate-in fade-in slide-in-from-bottom-6 items-center gap-3 overflow-hidden rounded-2xl border border-white/10 bg-[#1d1d1d]/95 p-3 text-white shadow-2xl backdrop-blur-md duration-300"
    >
      {img && <img src={img} alt="" className="size-12 rounded-xl object-cover" />}
      <p className="flex-1 text-sm">
        <span className="font-semibold">{title}</span> {message}
      </p>
      <Button size="sm" variant="destructive" className="rounded-full" onClick={onUndo}>
        {t("common.undo")}
      </Button>
      {/* countdown bar */}
      <span
        key={title}
        className="absolute start-0 bottom-0 h-0.5 w-full origin-left rtl:origin-right bg-red-500"
        style={{ animation: `shrink-x ${duration}ms linear forwards` }}
      />
    </div>
  )
}
