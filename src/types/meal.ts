// Types for TheMealDB API (https://www.themealdb.com/api.php)

export interface Category {
  idCategory: string
  strCategory: string
  strCategoryThumb: string
  strCategoryDescription: string
}

export interface CategoriesResponse {
  categories: Category[]
}

/** Short meal shape returned by the filter endpoint. */
export interface MealSummary {
  idMeal: string
  strMeal: string
  strMealThumb: string
}

/** Full meal shape returned by search / lookup endpoints. */
export interface MealDetails extends MealSummary {
  strMealAlternate: string | null
  strCategory: string
  strArea: string
  strInstructions: string
  strTags: string | null
  strYoutube: string
  strSource: string
  strImageSource: string | null
  strCreativeCommonsConfirmed: string | null
  dateModified: string | null
  [key: `strIngredient${number}`]: string | null
  [key: `strMeasure${number}`]: string | null
}

/** The API returns `meals: null` when nothing matches. */
export interface MealsResponse<T> {
  meals: T[] | null
}

/** Meal shape stored locally in the cart / favorites. */
export interface SavedMeal {
  id: string
  title: string
  img?: string
  category?: string
  from?: string
}
