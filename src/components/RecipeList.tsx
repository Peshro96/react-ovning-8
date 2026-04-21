import type { Recipe } from "../types"
import RecipeCard from "./RecipeCard"

type RecipeListProps = {
  recipes: Recipe[]
}

export default function RecipeList({ recipes }: RecipeListProps) {
  return (
    <div>
      <h2>Receptlista</h2>
      
      {/* Om inga recept finns ännu - visa meddelande */}
      {recipes.length === 0 ? (
        <p>Inga recept ännu.</p>
      ) : (
        /* Annars loopa igenom recepten och visa varje recept */
        recipes.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))
      )}
    </div>
  )
}
