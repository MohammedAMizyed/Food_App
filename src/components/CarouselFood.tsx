import { Carousel, CarouselContent, CarouselItem } from "./ui/carousel"
import Card from "./Card"
import Loader from "./Loader"
import { useFood } from "@/hooks/useFood"
import { useDirection } from "@/hooks/useDirection"

type Props = {
  search: string
  /** Heading shown above the carousel (defaults to the search term). */
  title?: string
}

export default function CarouselFood({ search, title = search }: Props) {
  const { data: meals, isPending } = useFood(search)
  const direction = useDirection()

  return (
    <section className="container mb-10">
      <h2 className="mb-5 text-4xl font-semibold capitalize text-white">{title}</h2>

      {isPending ? (
        <Loader />
      ) : (
        <Carousel key={direction} opts={{ direction }}>
          <CarouselContent>
            {meals?.map((meal) => (
              <CarouselItem
                key={meal.idMeal}
                className="basis-full sm:basis-1/3 lg:basis-1/4"
              >
                <Card
                  id={meal.idMeal}
                  img={meal.strMealThumb}
                  title={meal.strMeal}
                  category={meal.strCategory}
                  from={meal.strArea}
                />
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      )}
    </section>
  )
}
