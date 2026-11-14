export function normalize(value = "") {
  return String(value)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[’‘]/g, "'")
    .toLocaleLowerCase("fr")
    .trim();
}

export const categories = [
  {
    key: "ingredients",
    label: "Ingrédients",
  },
  {
    key: "appliance",
    label: "Appareils",
  },
  {
    key: "ustensils",
    label: "Ustensiles",
  },
];

export function valuesFor(recipe, category) {
  if (category === "ingredients") {
    return recipe.ingredients.map((item) => item.ingredient);
  }

  if (category === "appliance") {
    return [recipe.appliance];
  }

  return recipe.ustensils;
}

export function createSearchIndex(recipes) {
  return recipes.map((recipe) => ({
    recipe,

    text: normalize(
      [
        recipe.name,
        recipe.description,
        ...valuesFor(recipe, "ingredients"),
      ].join(" ")
    ),

    tags: Object.fromEntries(
      categories.map(({ key }) => [
        key,
        valuesFor(recipe, key).map(normalize),
      ])
    ),
  }));
}

export function filterRecipes(index, query, tags) {
  const term = normalize(query);

  return index
    .filter(
      (entry) =>
        (
          term.length < 3 ||
          entry.text.includes(term)
        ) &&
        tags.every((tag) =>
          entry.tags[tag.category].includes(
            normalize(tag.value)
          )
        )
    )
    .map((entry) => entry.recipe);
}

export function availableOptions(
  recipes,
  category,
  selected,
  query = ""
) {
  const unique = new Map();

  const used = new Set(
    selected
      .filter((tag) => tag.category === category)
      .map((tag) => normalize(tag.value))
  );

  for (const recipe of recipes) {
    for (const value of valuesFor(recipe, category)) {
      const key = normalize(value);

      if (
        !used.has(key) &&
        key.includes(normalize(query)) &&
        !unique.has(key)
      ) {
        unique.set(key, value);
      }
    }
  }

  return [...unique.values()].sort((a, b) =>
    a.localeCompare(b, "fr")
  );
}