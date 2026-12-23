# Inventaire des bonnes pratiques WeWeb appliquées

Cet inventaire s'appuie sur la documentation développeur WeWeb et sur les composants Icon et Button officiels/exportés étudiés avant la V1.

## Structure du dépôt

- Conserver `ww-config.js` à la racine et le composant dans `src/wwElement.vue`.
- Utiliser Vue 3 fourni par WeWeb : ne pas ajouter `vue` aux dépendances.
- Fournir les scripts `weweb serve` et `weweb build`.
- Versionner le composant dans `package.json`; l'incrément de version est requis pour publier une mise à jour WeWeb.
- Épingler la version du CLI pour rendre le build reproductible.
- Exclure `node_modules` et `dist` de Git.

## Contrat Vue du composant

- Le template possède une seule racine, jamais un fragment.
- La racine est l'élément éditable par WeWeb.
- `content` est une prop obligatoire et reste aussi plat que possible.
- Les propriétés résolues par WeWeb sont consommées depuis `content`; WeWeb prend en charge responsive, états et bindings.
- Le code spécifique à l'éditeur est encadré par `/* wwEditor:start */` et `/* wwEditor:end */` afin d'être retiré du front publié.
- Aucun accès au DOM n'est effectué pendant le rendu SSR; le chargement du CSS se fait dans `mounted`.

## `ww-config.js`

- Chaque valeur utilisée depuis `content` est déclarée dans `properties`.
- Les libellés sont traduits au minimum en anglais et en français.
- Les réglages fonctionnels sont placés dans `settings`; taille et couleur dans `style`.
- Les types natifs WeWeb sont privilégiés : `Text`, `TextSelect`, `Number` et `Color`.
- Les valeurs initiales sont explicites afin que la première insertion affiche immédiatement une icône.
- Les propriétés dynamiques sont `bindable` et possèdent une `bindingValidation` documentée.
- `fontSize` et `color` activent `responsive`, `states` et `classes` pour suivre le système de styles WeWeb.
- `iconName` et `variant` activent les états mais restent des réglages, pas des styles responsive.
- La racine limite ses displays à `flex` et `inline-flex`, comme l'ancien Icon.
- `autoByContent` évite qu'une icône en largeur automatique occupe tout l'espace disponible.
- `linkable` délègue les liens au mécanisme natif WeWeb.

## Défense face aux bindings

Une propriété bindable peut recevoir une valeur de n'importe quel type malgré le contrôle de l'éditeur. Le runtime doit donc rester défensif.

- `iconName` n'accepte qu'une chaîne anglaise en minuscules composée de lettres, chiffres et tirets internes.
- Un unique préfixe optionnel `fa-` est retiré.
- Une chaîne de classes (`fa-light fa-envelope`) est rejetée.
- Les tirets initiaux/finals, doubles préfixes, majuscules et valeurs non textuelles sont rejetés.
- `variant` utilise une liste blanche stricte : `solid`, `regular`, `light`, `thin`.
- Les classes DOM sont construites à partir des valeurs normalisées; aucune classe fournie par l'utilisateur n'est injectée directement.
- La taille n'est appliquée que si elle est un nombre fini.
- La couleur n'est appliquée que si elle est une chaîne non vide; le navigateur reste responsable de valider la syntaxe CSS.
- Une icône invalide ne produit aucun glyphe ou message visible.

## Styles et intégration avec WeWeb

- Ne pas définir dans le composant les marges, paddings, dimensions de boîte, positionnement ou arrière-plan gérés par l'éditeur WeWeb.
- Utiliser les styles en ligne uniquement pour les propriétés déclarées du composant (`font-size` et `color`).
- Laisser Font Awesome définir la famille, le poids et le pseudo-élément du glyphe.
- Conserver les styles locaux sous `scoped`.
- Ne pas utiliser `!important`, afin que les états et classes WeWeb restent composables.
- N'ajouter le curseur de lien qu'en dehors du mode édition.

## Liens

- Utiliser exclusivement `wwLib.wwElement.useLink()`.
- Appliquer le `tag` et les `properties` renvoyés par WeWeb à la racine.
- Ne pas créer manuellement un `<a>`, gérer la navigation ou recopier les attributs de lien.
- Le glyphe est décoratif (`aria-hidden="true"`). Pour un lien constitué uniquement d'une icône, l'intégrateur doit fournir un nom accessible dans le contexte WeWeb ou environnant.

## Chargement des assets

- Utiliser les Web Fonts + CSS FA7; aucun SVG et aucun `wwLib.useIcons()`.
- Charger une URL stable issue des chemins `Set path` de WeWeb, jamais une URL AWS propre à une application.
- Utiliser le `ownerDocument` de la racine pour viser le bon canvas/iframe Studio.
- Utiliser `wwLib.getFrontWindow().document` uniquement en secours.
- Donner au `<link>` un ID constant pour rendre le chargement idempotent entre toutes les instances.
- Garder le chargement compatible SSR : en l'absence de document, ne rien faire.
- Conserver les CSS officiels et leur structure relative `css/../webfonts/`.
- Limiter les assets à Classic Solid, Regular, Light et Thin en WOFF2.

## Sécurité et maintenance

- Ne jamais insérer de HTML provenant du nom d'icône (`innerHTML` est inutile).
- Construire le rendu avec des classes validées sur un élément `<i>` statique.
- Isoler la normalisation et le chargeur CSS dans un module testable sans WeWeb.
- Tester les valeurs valides, les bindings mal formés, la liste blanche des variantes, la déduplication du `<link>` et l'absence de DOM.
- Ne pas inclure les binaires ou CSS Font Awesome Pro dans ce dépôt sans vérifier la politique de licence et d'accès du dépôt GitHub.

## Sources consultées

- [WeWeb — Development process](https://developer.weweb.io/development-process.html)
- [WeWeb — Component anatomy](https://developer.weweb.io/component-anatomy.html)
- [WeWeb — `ww-config.js`](https://developer.weweb.io/api/ww-config-js.html)
- [WeWeb — Content property](https://developer.weweb.io/api/content-property.html)
- [WeWeb — Component interface](https://developer.weweb.io/api/component-interface.html)
- composants WeWeb `ww-icon`, `ww-button` et Icon deprecated présents dans l'export TechHive.
