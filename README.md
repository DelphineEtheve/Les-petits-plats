# Les Petits Plats

Application Next.js 16 et React 19, réalisée à partir de la base fournie et de ses 50 recettes.

## Lancer le projet

```sh
npm ci
npm run dev
```

Ouvrir http://localhost:3000.

```sh
node --test tests/search.test.mjs
npm run build
```

Le build génère une version statique dans `out/` ; elle peut être déployée sur un hébergement qui sert `404.html` pour les chemins inconnus. `npm start` ne sert pas un export statique : utiliser le serveur de développement ou un hébergement statique.

## Images originales à ajouter

Les images n'étaient pas présentes dans l'archive reçue. Copier les photos dans `public/images/`, en conservant les noms exacts de `data/recipes.json` (`Recette01.jpg` à `Recette50.jpg`). Nommer la bannière `hero.jpg`. Adapter ces chemins dans les composants ou le CSS si les fichiers originaux utilisent une autre organisation. Une illustration neutre remplace temporairement chaque photo absente. Relancer la compilation après ajout pour un déploiement statique.

## Organisation des styles

Les styles spécifiques sont maintenant isolés dans des CSS Modules. Consulter `CSS-MODULES.md` pour la répartition, les exemples et les instructions de migration. Le fond photographique se configure désormais dans `components/Banner.module.css`.

## Fonctionnement

- Recherche immédiate à partir de trois caractères, dans le titre, les ingrédients et la description.
- Majuscules, accents et apostrophes typographiques normalisés.
- Index préparé une fois ; moteur en JavaScript natif, sans bibliothèque de recherche.
- Tags ingrédients, appareils et ustensiles cumulés par intersection.
- Options dédupliquées et recalculées à partir des seules recettes affichées ; les tags actifs sont retirés des choix.
- Recherche indépendante dans chaque liste et suppression de chaque tag.
- Compteur, état sans résultat, réinitialisation et navigation clavier standard (Tab, Entrée, Échap).
- Fiches `/recette/[slug]`, métadonnées et page 404.
- Les instructions de préparation reprennent le JSON fourni ; aucune étape ou quantité n'a été inventée.
- Affichage responsive, polices locales, liens et champs étiquetés.

## Vérification

Huit tests automatisés du moteur passent, et la compilation de production génère l'accueil, les 50 fiches et la page 404. Le contrôle visuel dans un navigateur et la validation W3C restent à effectuer : l'outil de navigateur prévu par l'environnement n'était pas disponible. Une première version privée est publiée sur Sites. Les photos originales restent à ajouter pour finaliser le rendu.
