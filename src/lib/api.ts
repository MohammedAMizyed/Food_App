import axios from "axios"
import type {
  CategoriesResponse,
  MealDetails,
  MealsResponse,
  MealSummary,
} from "@/types/meal"

export const api = axios.create({
  baseURL: "https://www.themealdb.com/api/json/v1/1/",
})

export const getCategories = async () => {
  const { data } = await api.get<CategoriesResponse>("/categories.php")
  return data.categories
}

export const getMealsByCategory = async (category: string) => {
  const { data } = await api.get<MealsResponse<MealSummary>>("/filter.php", {
    params: { c: category },
  })
  return data.meals ?? []
}

export const searchMeals = async (search: string) => {
  const { data } = await api.get<MealsResponse<MealDetails>>("/search.php", {
    params: { s: search },
  })
  return data.meals ?? []
}

export const getMealById = async (id: string) => {
  const { data } = await api.get<MealsResponse<MealDetails>>("/lookup.php", {
    params: { i: id },
  })
  return data.meals?.[0] ?? null
}

/** Collects the non-empty ingredient / measure pairs of a meal. */
export const getIngredients = (meal: MealDetails) => {
  const list: { ingredient: string; measure: string }[] = []
  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`]?.trim()
    if (ingredient) {
      list.push({ ingredient, measure: meal[`strMeasure${i}`]?.trim() ?? "" })
    }
  }
  return list
}

export const getRandomMeal = async () => {
  const { data } = await api.get<MealsResponse<MealDetails>>("/random.php")
  return data.meals?.[0] ?? null
}
