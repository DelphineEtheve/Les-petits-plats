import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

import {
  createSearchIndex,
  filterRecipes,
  availableOptions,
  normalize,
} from "../lib/search.mjs";

const recipes = JSON.parse(
  readFileSync(
    new URL("../data/recipes.json", import.meta.url)
  )
);

const index = createSearchIndex(recipes);

test(
  "all 50 recipes remain below the three character threshold",
  () => {
    for (const query of ["", "p", "zz"]) {
      assert.equal(
        filterRecipes(index, query, []).length,
        50
      );
    }
  }
);

test("search ignores case and accents", () => {
  assert.deepEqual(
    filterRecipes(index, "RÉUNIONNAIS", []).map(
      (recipe) => recipe.id
    ),
    [3]
  );

  assert.deepEqual(
    filterRecipes(index, "reunionnais", []).map(
      (recipe) => recipe.id
    ),
    [3]
  );
});

test(
  "search covers names, ingredients and descriptions",
  () => {
    for (const query of [
      "limonade",
      "glaçons",
      "consistence désirée",
    ]) {
      assert.ok(
        filterRecipes(index, query, []).some(
          (recipe) => recipe.id === 1
        )
      );
    }
  }
);

test(
  "tags work before a text search and combine as an intersection",
  () => {
    const tags = [
      {
        category: "ingredients",
        value: "lait de COCO",
      },
      {
        category: "appliance",
        value: "cocotte",
      },
      {
        category: "ustensils",
        value: "couteau",
      },
    ];

    assert.deepEqual(
      filterRecipes(index, "", tags).map(
        (recipe) => recipe.id
      ),
      [3]
    );

    assert.equal(
      filterRecipes(index, "limonade", tags).length,
      0
    );

    assert.equal(
      filterRecipes(index, "", tags.slice(0, 1)).length > 1,
      true
    );
  }
);

test("two ingredient tags must both match", () => {
  const tags = [
    {
      category: "ingredients",
      value: "Lait de coco",
    },
    {
      category: "ingredients",
      value: "Poulet",
    },
  ];

  assert.deepEqual(
    filterRecipes(index, "", tags).map(
      (recipe) => recipe.id
    ),
    [3]
  );
});

test(
  "options come only from remaining recipes, exclude selected values, and deduplicate",
  () => {
    const selected = [
      {
        category: "ingredients",
        value: "Lait de coco",
      },
    ];

    const results = filterRecipes(
      index,
      "réunionnais",
      selected
    );

    const options = availableOptions(
      results,
      "ingredients",
      selected
    );

    assert.equal(options.length, 5);

    assert.equal(
      options.some(
        (value) => normalize(value) === "lait de coco"
      ),
      false
    );

    const all = availableOptions(
      recipes,
      "ingredients",
      []
    );

    assert.equal(
      new Set(all.map(normalize)).size,
      all.length
    );
  }
);

test(
  "dropdown search finds substrings without accents",
  () => {
    const options = availableOptions(
      recipes,
      "ingredients",
      [],
      "CREME"
    );

    assert.ok(options.length);

    assert.ok(
      options.every(
        (value) => normalize(value).includes("creme")
      )
    );
  }
);

test(
  "no results yields no available options; all routes are unique",
  () => {
    assert.equal(
      filterRecipes(index, "zzzzintrouvable", []).length,
      0
    );

    assert.deepEqual(
      availableOptions([], "ingredients", []),
      []
    );

    assert.equal(
      new Set(
        recipes.map((recipe) => recipe.slug)
      ).size,
      50
    );
  }
);