# Progression : site Pokémon 151

## Étapes

- [x] Étape 0 : mise en place
- [x] Étape 1 : les données (3 cartes ; extension au set complet à faire plus tard)
- [x] Étape 2 : la grille en JavaScript
- [x] Étape 3 : interactivité de base
- [x] Étape 4 : première scène Three.js
- [ ] Étape 5 : interaction 3D
- [ ] Étape 6 : reflets holographiques
- [ ] Étape 7 : finitions

## Ce que j'ai appris

### Étape 0
- Structurer un projet (`index.html`, `style.css`, `script.js`, `cartes.json`, `images/`) et le lancer avec Live Server.
- Charger un script en module avec `type="module"` : il attend déjà la lecture du HTML, donc `defer` est inutile.
- JSON : `[ ]` pour une liste, `{ }` pour un objet avec des paires `"clé": valeur`.

### Étape 1
- Interroger l'API TCGdex avec des URL (set 151 : `sv03.5`) et lire sa réponse en JSON.
- Écrire un JSON valide : même structure pour chaque objet, pas de virgule après le dernier élément.
- Éviter les répétitions : stocker l'URL de base de l'image et ajouter `/low.webp` ou `/high.webp` en JavaScript.

### Étape 2
- Charger des données avec `fetch` et `async`/`await`, puis créer des éléments (`forEach`, `createElement`, `appendChild`, template literals).
- Faire une grille responsive (`repeat(auto-fill, minmax(180px, 1fr))`) et un effet au survol (`:hover`, `transform`, `transition`).
- Utiliser `loading="lazy"`, `aspect-ratio`, les variables CSS et des polices Google Fonts.

### Étape 3
- Réagir aux événements avec `addEventListener` (`click`, `keydown`, `input`) et comprendre `event.target` et le bubbling.
- Ouvrir et fermer une modale avec `classList.add` / `classList.remove` (bouton, `Échap`, clic sur le voile).
- Faire une recherche avec `filter`, `includes` et `toLowerCase`, puis masquer les cartes qui ne correspondent pas.

### Étape 4
- Assembler une scène Three.js (scène, caméra, renderer, mesh = géométrie + matériau) et la dessiner en boucle avec `requestAnimationFrame`.
- Charger une image en texture avec `TextureLoader` (`SRGBColorSpace`, `needsUpdate`) et libérer sa mémoire avec `dispose`.
- Adapter la toile à la fenêtre (`Math.min`, ratio 63 / 88, événement `resize`) et passer une fonction sans parenthèses à un écouteur.

### Git (en bonus)
- `commit`, `remote`, `push`, `pull`, `clone` ; dépôt : https://github.com/ClaymanFR/Pokemon151

## Pour reprendre

Prochaine mission (étape 5) : faire tourner la carte à la souris ou au doigt (`pointermove`), puis comparer avec `OrbitControls` ; inertie, retour en douceur, dos de carte.

À faire à l'étape 7 : vérifier que la carte ne dépasse pas en largeur sur un écran très étroit ; netteté mobile avec `setPixelRatio`.

À faire plus tard : étendre `cartes.json` au set complet.

Idée gardée pour plus tard : bouton thème clair / sombre (variables déjà prêtes dans `style.css`).

Champs d'une carte : `id`, `localId`, `image` (URL de base), `name`, `rarity`, `type`, `hp`.
