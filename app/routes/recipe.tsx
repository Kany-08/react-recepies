import recipes from "../data/recipes.json";
import type { Route } from "./+types/recipe";

export default function RecipePage({ params }: Route.ComponentProps) {
  const id = +params.recipeId;
  const recipe = recipes.find((r) => r.id === id);

  if (!recipe) {
    return "Рецепт не найден";
  }
  return (
    <article>
      <h3>{recipe.title}</h3>
      <p>{recipe.description}</p>
    </article>
  );
}
