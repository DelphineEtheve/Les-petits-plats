import recipes from "@/data/recipes.json";
import RecipeExplorer from "@/components/RecipeExplorer";

export default function Home() {
  return (
    <RecipeExplorer recipes={recipes} />
  );
}