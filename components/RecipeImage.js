"use client";
import styles from "./RecipeImage.module.css";
import { useState } from "react";
export default function RecipeImage({ recipe }) {
  const [missing, setMissing] = useState(false);
  return missing ? (
    <div
      className={styles.photoPlaceholder}
      role="img"
      aria-label={`Photo de ${recipe.name} à ajouter`}
    >
      <svg
        viewBox="0 0 80 80"
        width="72"
        height="72"
        fill="none"
        aria-hidden="true"
      >
        <circle
          cx="40"
          cy="40"
          r="25"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <circle cx="40" cy="40" r="18" stroke="currentColor" />
        <path
          d="M7 15v15c0 7 8 7 8 0V15M11 15v49M69 15v49M69 15c-8 5-9 25 0 25"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
      <span>Les Petits Plats</span>
    </div>
  ) : (
    <img
      className={styles.image}
      src={`/images/${recipe.image}`}
      alt={recipe.name}
      onError={() => setMissing(true)}
      loading="lazy"
      width="600"
      height="500"
    />
  );
}
