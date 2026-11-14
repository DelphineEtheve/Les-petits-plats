# Organisation des styles

Les styles de ce projet sont répartis entre un fichier global et onze CSS Modules.

## Ce qui reste global

`app/globals.css` contient uniquement les polices, les variables de couleurs, les règles de base du document (body, box-sizing, titres, liens et boutons), le focus clavier commun et la préférence de réduction des animations.

## Où modifier chaque partie

| Fichier | Responsabilité |
| --- | --- |
| `components/RecipeExplorer.module.css` | Accueil : bannière, recherche principale, barre des filtres, compteur, tags sélectionnés, grille et état vide |
| `components/TagFilter.module.css` | Un filtre déroulant : bouton, champ interne, liste et état ouvert |
| `components/RecipeCard.module.css` | Carte recette, position du badge et variantes du visuel provisoire |
| `components/RecipeImage.module.css` | Photo et illustration de remplacement |
| `components/IngredientList.module.css` | Liste des ingrédients réutilisée sur les cartes et les fiches |
| `components/TimeBadge.module.css` | Badge de durée réutilisé sur les cartes et les fiches |
| `components/Brand.module.css` | Nom du site et symbole |
| `components/Footer.module.css` | Pied de page commun |
| `components/Banner.module.css` | Fond photographique partagé entre accueil, fiche et page 404 |
| `app/recette/[slug]/page.module.css` | Mise en page des fiches recettes |
| `app/not-found.module.css` | Page 404 |

Les media queries sont placées dans les modules des éléments concernés. Les classes locales protègent les composants contre les collisions de noms.

## Utiliser un module dans React

```jsx
import styles from "./RecipeCard.module.css";

<article className={styles.recipeCard}>
  {/* Contenu */}
</article>
```

```css
.recipeCard {
  background: white;
  border-radius: 21px;
}
```

Les noms des classes sont maintenant en camelCase : `recipe-card` devient `recipeCard`. Next.js génère leur nom unique dans le HTML. Il faut donc utiliser l'objet `styles`, plutôt qu'une chaîne telle que `className="recipeCard"`.

## Deux petits composants réutilisables

`IngredientList` a été déplacé depuis `RecipeCard.js` vers `IngredientList.js`. La fiche l'importe directement depuis ce nouveau fichier.

`TimeBadge.js` regroupe l'affichage de la durée et reçoit une prop `minutes`. Une prop facultative `className` permet à la carte de positionner son badge sans modifier le composant partagé.

## Variables CSS de présentation

Les variables globales de couleurs restent dans `:root`.

Trois réglages plus locaux permettent aux composants de coopérer sans cibler les classes privées d'un autre module :

- `--ingredient-columns` : la fiche ajuste le nombre de colonnes de la liste d'ingrédients selon la largeur d'écran ; deux colonnes par défaut sur les cartes.
- `--placeholder-background` et `--placeholder-color` : la carte personnalise son illustration provisoire.
- `--banner-position` : la fiche ajuste le cadrage de la bannière partagée.

Les règles des composants utilisent `var(...)` avec une valeur par défaut lorsque le parent ne fournit pas ces réglages.

## Intégrer cette version chez toi

1. Conserve une copie de ton projet actuel.
2. Décompresse cette version dans un nouveau dossier.
3. Copie tes photos dans son dossier `public/images/` en conservant leurs noms.
4. Si ta bannière n'est pas `hero.jpg`, adapte son chemin dans `components/Banner.module.css`.
5. Reporte tes éventuelles modifications personnelles : cette archive provient de la version initiale fournie, et ne contient pas tes changements locaux.
6. Lance `npm ci`, puis `npm run dev`.

Il faut mettre à jour les composants et les CSS ensemble : recopier seulement les modules ne suffit pas, car les attributs `className` et les imports ont changé.

## Vérification

Les huit tests du moteur passent et le build Next.js génère l'accueil, les 50 fiches et la page 404. Les références de classes dans les composants ont été vérifiées. Le rendu doit encore être contrôlé dans ton navigateur avec tes images : le navigateur prévu par cet environnement n'est pas disponible.
