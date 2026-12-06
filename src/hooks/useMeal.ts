import { getMealById } from "@/lib/api"
import { useQuery } from "@tanstack/react-query"

export const useMeal = (id?: string) =>
  useQuery({
    queryKey: ["meal", id],
    queryFn: () => getMealById(id!),
    enabled: !!id,
  })
