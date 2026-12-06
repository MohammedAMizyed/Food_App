import { getMealsByCategory } from "@/lib/api"
import { useQuery } from "@tanstack/react-query"

export const useCategorySearch = (category: string) =>
  useQuery({
    queryKey: ["categorySearch", category],
    queryFn: () => getMealsByCategory(category),
  })
