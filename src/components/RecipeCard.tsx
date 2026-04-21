import type { Recipe } from '../types'

type RecipeCardProps = {
  recipe: Recipe
}

export default function RecipeCard({ recipe }: RecipeCardProps) {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "10px",
        marginBottom: "10px",
        borderRadius: "8px",
      }}
    >
      <h3>{recipe.name}</h3>
      <p>
        <strong>Ingredienser:</strong> {recipe.ingredients}
      </p>
      <p>
        <strong>Tillagningstid:</strong> {recipe.time}
      </p>
    </div>
  )
}
