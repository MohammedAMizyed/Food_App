import { useState } from "react"
import { useTranslation } from "react-i18next"
import { Link } from "react-router-dom"
import { FaHeart } from "react-icons/fa6"
import { FiArrowRight, FiMinus, FiPlus, FiShoppingBag, FiTrash2 } from "react-icons/fi"
import { Button } from "@/components/ui/button"
import ConfirmClearButton from "@/components/ConfirmClearButton"
import EmptyState from "@/components/EmptyState"
import PageHero from "@/components/PageHero"
import SectionTitle from "@/components/SectionTitle"
import UndoToast from "@/components/UndoToast"
import { cn } from "@/lib/utils"
import { useCart, type CartItem } from "@/store/useCart"
import { useFavorite } from "@/store/useFavorite"

const REMOVE_ANIMATION_MS = 300

type RowProps = {
  item: CartItem
  index: number
  leaving: boolean
  onRemove: () => void
}

function CartRow({ item, index, leaving, onRemove }: RowProps) {
  const { t } = useTranslation()
  const { increaseQuantity, decreaseQuantity } = useCart()
  const { isFavorite, toggleFavorite } = useFavorite()
  const { quantity, ...meal } = item
  const favorite = isFavorite(item.id)

  return (
    <li
      style={{ animationDelay: `${index * 80}ms`, transitionDuration: `${REMOVE_ANIMATION_MS}ms` }}
      className={cn(
        "group relative flex animate-in fade-in slide-in-from-start-6 fill-mode-both items-center gap-4 overflow-hidden rounded-2xl border border-white/5 bg-[#1d1d1d] p-3 duration-500 sm:gap-6",
        "transition-all hover:border-red-500/30 hover:shadow-lg hover:shadow-red-900/20",
        leaving && "pointer-events-none translate-x-10 opacity-0 rtl:-translate-x-10",
      )}
    >
      {/* red accent bar on hover */}
      <span className="absolute inset-y-0 start-0 w-1 origin-top scale-y-0 bg-red-500 transition-transform duration-300 group-hover:scale-y-100" />

      <Link to={`/meal/${item.id}`} className="relative shrink-0 overflow-hidden rounded-xl">
        <img
          className="h-[90px] w-[110px] object-cover transition-transform duration-500 group-hover:scale-110 sm:h-[119px] sm:w-[167px]"
          src={item.img}
          alt={item.title}
        />
        <span
          key={quantity}
          className="absolute start-2 top-2 flex size-7 animate-in zoom-in-50 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white shadow-md"
        >
          ×{quantity}
        </span>
      </Link>

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <Link to={`/meal/${item.id}`} className="min-w-0">
            <h2 className="truncate text-[18px] font-semibold transition-colors hover:text-red-400 sm:text-[20px]">
              {item.title}
            </h2>
          </Link>
          <button
            type="button"
            onClick={() => toggleFavorite(meal)}
            aria-label={favorite ? t("common.removeFavorite") : t("common.addFavorite")}
            aria-pressed={favorite}
            className={cn(
              "shrink-0 cursor-pointer p-1 text-lg transition-all duration-200 hover:scale-125 active:scale-90",
              favorite ? "text-red-500" : "text-white/30 hover:text-red-400",
            )}
          >
            <FaHeart />
          </button>
        </div>

        <div className="my-1 flex flex-wrap gap-2 text-xs">
          {item.category && (
            <span className="rounded-full bg-white/5 px-2.5 py-0.5 text-white/60">{item.category}</span>
          )}
          {item.from && (
            <span className="rounded-full bg-red-500/10 px-2.5 py-0.5 text-red-400">{item.from}</span>
          )}
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1 rounded-full border border-white/20 bg-black/30 p-1">
            <button
              type="button"
              aria-label={t("cart.decrease")}
              disabled={quantity <= 1}
              onClick={() => decreaseQuantity(item.id)}
              className="flex size-8 cursor-pointer items-center justify-center rounded-full transition-all hover:bg-white/10 active:scale-90 disabled:cursor-not-allowed disabled:opacity-30"
            >
              <FiMinus />
            </button>
            <span key={quantity} className="w-8 animate-in zoom-in-50 text-center font-bold">
              {quantity}
            </span>
            <button
              type="button"
              aria-label={t("cart.increase")}
              onClick={() => increaseQuantity(item.id)}
              className="flex size-8 cursor-pointer items-center justify-center rounded-full transition-all hover:bg-red-500 active:scale-90"
            >
              <FiPlus />
            </button>
          </div>

          <button
            type="button"
            onClick={onRemove}
            className="flex cursor-pointer items-center gap-2 text-sm text-white/60 transition-colors hover:text-red-500"
          >
            <FiTrash2 className="transition-transform group-hover:rotate-12" /> {t("cart.remove")}
          </button>
        </div>
      </div>
    </li>
  )
}

export default function Cart() {
  const { t } = useTranslation()
  const { cart, removeFromCart, restoreItem, clearCart } = useCart()
  const [leaving, setLeaving] = useState<string[]>([])
  const [lastRemoved, setLastRemoved] = useState<CartItem | null>(null)

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)

  /** Plays the slide-out animation, then removes the item. */
  const handleRemove = (item: CartItem) => {
    setLeaving((prev) => [...prev, item.id])
    setTimeout(() => {
      removeFromCart(item.id)
      setLeaving((prev) => prev.filter((id) => id !== item.id))
      setLastRemoved(item)
    }, REMOVE_ANIMATION_MS)
  }

  const handleUndo = () => {
    if (lastRemoved) restoreItem(lastRemoved)
    setLastRemoved(null)
  }

  return (
    <>
      <PageHero crumbs={[{ label: t("cart.crumb") }]} />

      <div className="container text-white">
        {cart.length === 0 ? (
          <EmptyState message={t("cart.empty")} />
        ) : (
          <>
            <SectionTitle title={t("cart.title")} subtitle={t("cart.subtitle")} className="my-12" />

            <div className="mb-12 grid gap-8 lg:grid-cols-[1fr_360px]">
              <div>
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <p className="text-lg text-white/70">
                    <span key={cart.length} className="inline-block animate-in zoom-in-50 font-bold text-white">
                      {cart.length}
                    </span>{" "}
                    {t("cart.inCart", { count: cart.length })}
                  </p>
                  <ConfirmClearButton
                    onConfirm={() => {
                      clearCart()
                      setLastRemoved(null)
                    }}
                  />
                </div>

                <ul className="flex flex-col gap-4">
                  {cart.map((item, i) => (
                    <CartRow
                      key={item.id}
                      item={item}
                      index={i}
                      leaving={leaving.includes(item.id)}
                      onRemove={() => handleRemove(item)}
                    />
                  ))}
                </ul>
              </div>

              {/* Summary */}
              <aside className="h-fit animate-in fade-in slide-in-from-end-6 rounded-2xl border border-white/5 bg-[#1d1d1d] p-6 duration-700 lg:sticky lg:top-24">
                <div className="mb-5 flex items-center gap-3">
                  <span className="flex size-11 items-center justify-center rounded-full bg-red-500/15 text-xl text-red-500">
                    <FiShoppingBag />
                  </span>
                  <h2 className="secondaryFont text-3xl">{t("cart.summary")}</h2>
                </div>

                {/* stacked thumbnails */}
                <div className="mb-5 flex -space-x-3">
                  {cart.slice(0, 5).map((item) => (
                    <img
                      key={item.id}
                      src={item.img}
                      alt=""
                      className="size-11 rounded-full border-2 border-[#1d1d1d] object-cover transition-transform duration-200 hover:z-10 hover:-translate-y-1 hover:scale-110"
                    />
                  ))}
                  {cart.length > 5 && (
                    <span className="flex size-11 items-center justify-center rounded-full border-2 border-[#1d1d1d] bg-white/10 text-sm font-bold">
                      +{cart.length - 5}
                    </span>
                  )}
                </div>

                <ul className="mb-4 max-h-48 space-y-2 overflow-y-auto pe-1 text-sm text-white/70">
                  {cart.map((item) => (
                    <li key={item.id} className="flex justify-between gap-3">
                      <span className="truncate">{item.title}</span>
                      <span className="shrink-0 font-semibold text-white">×{item.quantity}</span>
                    </li>
                  ))}
                </ul>

                <dl className="space-y-2 border-t border-white/10 pt-4 text-white/70">
                  <div className="flex justify-between">
                    <dt>{t("cart.meals")}</dt>
                    <dd className="font-bold text-white">{cart.length}</dd>
                  </div>
                  <div className="flex justify-between text-lg">
                    <dt>{t("cart.totalItems")}</dt>
                    <dd key={totalItems} className="animate-in zoom-in-75 font-bold text-red-500">
                      {totalItems}
                    </dd>
                  </div>
                </dl>

                <Button
                  variant="destructive"
                  className="group mt-6 w-full rounded-xl py-6 text-lg transition-transform active:scale-95"
                >
                  {t("cart.checkout")}
                  <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
                </Button>
                <Button asChild variant="link" className="mt-2 w-full text-white">
                  <Link to="/shop">{t("common.continueShopping")}</Link>
                </Button>
              </aside>
            </div>
          </>
        )}
      </div>

      {lastRemoved && (
        <UndoToast
          img={lastRemoved.img}
          title={lastRemoved.title}
          message={t("cart.removed")}
          onUndo={handleUndo}
          onClose={() => setLastRemoved(null)}
        />
      )}
    </>
  )
}
