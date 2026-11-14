import styles from "./IngredientList.module.css";
export default function IngredientList({ ingredients }) {
  return (
    <dl className={styles.ingredients}>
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
