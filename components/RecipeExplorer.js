"use client";

import { useMemo, useState } from "react";

import {
  categories,
  createSearchIndex,
  filterRecipes,
} from "@/lib/search.mjs";

import Brand from "./Brand";
import RecipeCard from "./RecipeCard";
import TagFilter from "./TagFilter";
import { CloseIcon, SearchIcon } from "./Icons";

export default function RecipeExplorer({ recipes }) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState([]);

  const index = useMemo(
    () => createSearchIndex(recipes),
    [recipes]
  );

  const results = useMemo(
    () => filterRecipes(index, query, selected),
    [index, query, selected]
  );

  function reset() {
    setQuery("");
    setSelected([]);
  }

  return (
    <>
      <header className="hero">
        <Brand />

        <div className="hero-content">
          <h1>
            DÉCOUVREZ NOS RECETTES
            <br />
            DU QUOTIDIEN, SIMPLES ET DÉLICIEUSES
          </h1>

          <form
            className="main-search"
            role="search"
            onSubmit={(event) => event.preventDefault()}
          >
            <label
              className="sr-only"
              htmlFor="recipe-search"
            >
              Rechercher une recette ou un ingrédient
            </label>

            <input
              id="recipe-search"
              type="search"
              placeholder="Rechercher une recette, un ingrédient…"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              autoComplete="off"
            />

            {query && (
              <button
                className="clear-search"
                type="button"
                aria-label="Effacer la recherche"
                onClick={() => setQuery("")}
              >
                <CloseIcon />
              </button>
            )}

            <button
              className="search-button"
              type="submit"
              aria-label="Rechercher"
            >
              <SearchIcon />
            </button>
          </form>
        </div>
      </header>

      <main className="catalog">
        <div className="filter-toolbar">
          <div className="filter-group">
            {categories.map((category) => (
              <TagFilter
                key={category.key}
                category={category}
                recipes={results}
                selected={selected}
                onSelect={(tag) =>
                  setSelected((tags) => [...tags, tag])
                }
              />
            ))}
          </div>

          <p
            className="recipe-count"
            aria-live="polite"
            aria-atomic="true"
          >
            {results.length} recette
            {results.length !== 1 ? "s" : ""}
          </p>
        </div>

        {selected.length > 0 && (
          <div
            className="selected-tags"
            aria-label="Filtres sélectionnés"
          >
            {selected.map((tag) => (
              <button
                type="button"
                className="selected-tag"
                key={`${tag.category}-${tag.value}`}
                aria-label={`Retirer le filtre ${tag.value}`}
                onClick={() =>
                  setSelected((tags) =>
                    tags.filter((item) => item !== tag)
                  )
                }
              >
                {tag.value}
                <CloseIcon />
              </button>
            ))}

            <button
              className="reset-tags"
              type="button"
              onClick={reset}
            >
              Tout effacer
            </button>
          </div>
        )}

        {results.length ? (
          <div className="recipe-grid">
            {results.map((recipe) => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <h2>Aucune recette trouvée</h2>

            <p>
              {query.trim().length >= 3
                ? `Aucune recette ne contient « ${query.trim()} ».`
                : "Aucune recette ne correspond à ces filtres."}
              {" "}
              Vous pouvez chercher « tarte aux pommes »,
              « poisson », etc.
            </p>

            <button
              type="button"
              onClick={reset}
            >
              Réinitialiser la recherche
            </button>
          </div>
        )}
      </main>
    </>
  );
}