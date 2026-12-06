import { Carousel, CarouselContent, CarouselItem } from "./ui/carousel"
import { cn } from "@/lib/utils"
import { useCategories } from "@/hooks/useCategories"
import { useDirection } from "@/hooks/useDirection"
import { FaCheck } from "react-icons/fa6"

type Props = {
  selected: string
  onSelect: (category: string) => void
  className?: string
}

export default function CarouselCategories({ selected, onSelect, className }: Props) {
  const { data: categories } = useCategories()
  const direction = useDirection()

  return (
    <div className={cn("w-full", className)}>
      <Carousel key={direction} opts={{ direction }}>
        <CarouselContent>
          {categories?.map((category) => {
            const isSelected = selected === category.strCategory
            return (
              <CarouselItem
                key={category.idCategory}
                className="basis-1/2 sm:basis-1/4 lg:basis-[14%]"
              >
                <button
                  type="button"
                  onClick={() => onSelect(category.strCategory)}
                  aria-pressed={isSelected}
                  className="flex w-full cursor-pointer flex-col items-center gap-5"
                >
                  <div className="relative">
                    <img
                      className={cn(
                        "size-35 rounded-full border-4 object-cover",
                        isSelected ? "border-red-500" : "border-white",
                      )}
                      src={category.strCategoryThumb}
                      alt={category.strCategory}
                    />
                    {isSelected && (
                      <span className="absolute end-0 top-0 flex size-[35px] items-center justify-center rounded-full bg-red-500 text-white">
                        <FaCheck />
                      </span>
                    )}
                  </div>
                  <span className="text-[24px] font-semibold text-white">
                    {category.strCategory}
                  </span>
                </button>
              </CarouselItem>
            )
          })}
        </CarouselContent>
      </Carousel>
    </div>
  )
}
