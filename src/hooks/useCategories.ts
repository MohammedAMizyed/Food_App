import { getCategories } from "@/lib/api"
import { useQuery } from "@tanstack/react-query"

export const useCategories = () =>
  useQuery({
    queryKey: ["categories"],
    queryFn: getCategories,
    staleTime: Infinity,
  })
