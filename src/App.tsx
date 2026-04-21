import { useState } from "react"
import RecipeForm from "./components/RecipeForm"
import RecipeList from "./components/RecipeList"
import type { Recipe } from "./types"

export default function App() {
  // App håller receptlistan i state
  const [recipes, setRecipes] = useState<Recipe[]>([])

  // Callback-funktion för att lägga till nytt recept
  // Mottar ett recept utan ID, skapar ID med Date.now och lägger till i state
  const addRecipe = (newRecipe: Omit<Recipe, "id">) => {
    const recipeWithId: Recipe = {
      id: Date.now(),
      ...newRecipe,
    }

    // Uppdatera receptlistan - lägg till det nya receptet
    setRecipes((prevRecipes) => [...prevRecipes, recipeWithId])
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Recept-app</h1>
      
      {/* RecipeForm skickar nya recept till App via addRecipe callback */}
      <RecipeForm onAddRecipe={addRecipe} />
      
      {/* RecipeList tar emot receptlistan och loopar igenom den */}
      <RecipeList recipes={recipes} />
    </div>
  )
}
