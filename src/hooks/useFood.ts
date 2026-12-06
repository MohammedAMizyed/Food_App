import { searchMeals } from "@/lib/api"
import { useQuery } from "@tanstack/react-query"

export const useFood = (search: string) =>
  useQuery({
    queryKey: ["food", search],
    queryFn: () => searchMeals(search),
  })
