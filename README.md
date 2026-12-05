# lem9700.github.io

Portfolio interactif et bilingue (FR / EN) de Malik El Boazzati : HTML, CSS et JavaScript, sans framework ni build.

## Structure

```
index.html            squelette de la page
data/content.js       TOUT le contenu, en français et en anglais
assets/js/app.js      moteur de rendu, profils visiteur, routage des études de cas
assets/css/style.css  styles et polices hébergées dans le repo
assets/fonts/         Schibsted Grotesk, JetBrains Mono (woff2, sous-ensemble latin)
```

## Ajouter du contenu

Modifier uniquement `data/content.js`. Un texte s'écrit en chaîne simple (identique dans les deux langues) ou en objet `{ fr: '…', en: '…' }`. Si l'anglais manque, le français s'affiche.

| Pour ajouter… | Modifier |
|---|---|
| Un projet | `projects` |
| Une étude de cas | `projects[].caseStudy` (la page `#/projets/<id>` et le lien apparaissent automatiquement) |
| Une expérience ou une formation | `timeline` (la section « Parcours » apparaît dès la première entrée) |
| Une certification | `certifications` (`issuer` et `year` optionnels) |
| Une techno | `stack` |
| La photo | `identity.photo` (de préférence un fichier dans `assets/img/`) |

Une section sans contenu n'est jamais affichée. L'ordre des sections dépend du profil choisi par le visiteur (`personas[].order`).

## Études de cas

Chaque étude de cas a une URL partageable : `https://lem9700.github.io/#/projets/kitchen`. Un lien direct ouvre l'étude sans loader ni onboarding.

Le routage passe par le hash (`#/…`) : aucune page supplémentaire à générer, et aucun conflit avec les autres sites GitHub Pages du compte, servis sous `lem9700.github.io/<repo>`. En contrepartie, les moteurs de recherche indexent mal ces URLs. Si le référencement des études de cas devient un objectif, un petit script Node pourra générer une page statique par projet à partir de `content.js`.

## Ajouter un nouveau type de section

1. Ajouter ses titres dans `sections` (`data/content.js`).
2. Ajouter sa fonction de rendu dans `SECTION_RENDERERS` (`assets/js/app.js`). Elle renvoie `null` quand il n'y a rien à afficher.
3. Ajouter sa clé dans le `order` des profils concernés.

## Tester en local

Ouvrir `index.html` dans le navigateur : aucun serveur n'est nécessaire.
