# Progression : site Pokémon 151

## Étapes

- [x] Étape 0 : mise en place
- [x] Étape 1 : les données (3 cartes ; extension au set complet à faire plus tard)
- [ ] Étape 2 : la grille en JavaScript
- [ ] Étape 3 : interactivité de base
- [ ] Étape 4 : première scène Three.js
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

### Git (en bonus)
- `commit`, `remote`, `push`, `pull`, `clone` ; dépôt : https://github.com/ClaymanFR/Pokemon151

## Pour reprendre

Prochaine mission (étape 2) : charger `cartes.json` avec `fetch` et afficher les cartes dans une grille.

Champs d'une carte : `id`, `image` (URL de base), `name`, `rarity`, `type`, `hp`.
