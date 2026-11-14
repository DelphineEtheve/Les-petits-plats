import styles from "./page.module.css";
import bannerStyles from "@/components/Banner.module.css";
import Link from "next/link";
import { notFound } from "next/navigation";
import recipes from "@/data/recipes.json";
import Brand from "@/components/Brand";
import RecipeImage from "@/components/RecipeImage";
import IngredientList from "@/components/IngredientList";
import TimeBadge from "@/components/TimeBadge";
export function generateStaticParams() {
  return recipes.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const recipe = recipes.find((item) => item.slug === slug);
  return { title: recipe?.name || "Recette introuvable" };
}
export default async function RecipePage({ params }) {
  const { slug } = await params;
  const recipe = recipes.find((item) => item.slug === slug);
  if (!recipe) notFound();
  return (
    <>
      <header className={`${bannerStyles.background} ${styles.compactHeader}`}>
        <Brand />
      </header>
      <main className={styles.recipeDetail}>
        <Link href="/" className={styles.backLink}>
          ← Toutes les recettes
        </Link>
        <div className={styles.detailGrid}>
          <div className={styles.detailPhoto}>
            <RecipeImage recipe={recipe} />
          </div>
          <article className={styles.detailContent}>
            <h1>{recipe.name}</h1>
            <section>
              <h2>Temps de préparation</h2>
              <TimeBadge minutes={recipe.time} />
            </section>
            <section>
              <h2>
                Ingrédients{" "}
                <span>
                  · {recipe.servings} personne{recipe.servings > 1 ? "s" : ""}
                </span>
              </h2>
              <IngredientList ingredients={recipe.ingredients} />
            </section>
            <section>
              <h2>Ustensiles nécessaires</h2>
              <p>{recipe.ustensils.join(", ")}</p>
            </section>
            <section>
              <h2>Appareil nécessaire</h2>
              <p>{recipe.appliance}</p>
            </section>
            <section>
              <h2>Recette</h2>
              <p className={styles.instructions}>{recipe.description}</p>
            </section>
          </article>
        </div>
      </main>
    </>
  );
}
