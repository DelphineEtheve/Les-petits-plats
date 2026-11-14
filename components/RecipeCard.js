import Link from "next/link";
import RecipeImage from "./RecipeImage";

export function IngredientList({ ingredients }) {
  return (
    <dl className="ingredients">
      {ingredients.map((item, i) => (
        <div key={`${item.ingredient}-${i}`}>
          <dt>{item.ingredient}</dt>

          <dd>
            {[item.quantity, item.unit]
              .filter((value) => value !== undefined)
              .join(" ") || "À votre goût"}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export default function RecipeCard({ recipe }) {
  return (
    <article className="recipe-card">
      <Link
        href={`/recette/${recipe.slug}`}
        className="card-link"
      >
        <div className="card-photo">
          <RecipeImage recipe={recipe} />

          <span className="time">
            {recipe.time} min
          </span>
        </div>

        <div className="card-body">
          <h2>{recipe.name}</h2>

          <h3>Recette</h3>

          <p className="recipe-description">
            {recipe.description}
          </p>

          <h3>Ingrédients</h3>

          <IngredientList
            ingredients={recipe.ingredients}
          />
        </div>
      </Link>
    </article>
  );
}