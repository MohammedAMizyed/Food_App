import { getRandomMeal } from "@/lib/api"
import { useQuery } from "@tanstack/react-query"

/** One random meal; call `refetch()` for another one. */
export const useRandomMeal = () =>
  useQuery({
    queryKey: ["randomMeal"],
    queryFn: getRandomMeal,
    staleTime: Infinity,
  })
