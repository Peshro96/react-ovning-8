import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import type { Recipe } from '../types'

type RecipeFormProps = {
  onAddRecipe: (recipe: Omit<Recipe, "id">) => void
}

type FormData = {
  name: string
  ingredients: string
  time: string
}

export default function RecipeForm({ onAddRecipe }: RecipeFormProps) {
  // Controlled inputs - datan ligger i state
  const [formData, setFormData] = useState<FormData>({
    name: "",
    ingredients: "",
    time: "",
  })

  // Uppdatera state när användaren skriver
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }))
  }

  // Hantera formulärets submit
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    // Stoppa sidans refresh
    e.preventDefault()

    // Skapa ett nytt recept-objekt
    const newRecipe = {
      name: formData.name,
      ingredients: formData.ingredients,
      time: formData.time,
    }

    // Skicka upp det nya receptet till App via callback
    onAddRecipe(newRecipe)

    // Tömma formuläret efter submit
    setFormData({
      name: "",
      ingredients: "",
      time: "",
    })
  }

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      {/* Input för receptets namn */}
      <div>
        <label>Receptets namn: </label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
        />
      </div>

      {/* Input för ingredienser */}
      <div>
        <label>Ingredienser: </label>
        <input
          type="text"
          name="ingredients"
          value={formData.ingredients}
          onChange={handleChange}
        />
      </div>

      {/* Input för tillagningstid */}
      <div>
        <label>Tillagningstid: </label>
        <input
          type="text"
          name="time"
          value={formData.time}
          onChange={handleChange}
        />
      </div>

      <button type="submit" style={{ marginTop: "10px" }}>
        Lägg till recept
      </button>
    </form>
  )
}
