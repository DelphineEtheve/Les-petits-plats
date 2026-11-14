import styles from "./RecipeCard.module.css";
import IngredientList from "./IngredientList";
import TimeBadge from "./TimeBadge";
import Link from "next/link";
import RecipeImage from "./RecipeImage";
export default function RecipeCard({ recipe }) {
  return (
    <article className={styles.recipeCard}>
      <Link href={`/recette/${recipe.slug}`} className={styles.cardLink}>
        <div className={styles.cardPhoto}>
          <RecipeImage recipe={recipe} />
          <TimeBadge minutes={recipe.time} className={styles.timeBadge} />
        </div>
        <div className={styles.cardBody}>
          <h2>{recipe.name}</h2>
          <h3>Recette</h3>
          <p className={styles.recipeDescription}>{recipe.description}</p>
          <h3>Ingrédients</h3>
          <IngredientList ingredients={recipe.ingredients} />
        </div>
      </Link>
    </article>
  );
}
