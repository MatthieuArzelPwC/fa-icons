# Font Awesome 7 Icon for WeWeb

Coded component WeWeb minimal pour rendre les icônes **Font Awesome Pro 7.2 Classic** avec les Web Fonts officielles.

La V1 prend en charge exclusivement :

- Solid 900;
- Regular 400;
- Light 300;
- Thin 100.

Elle n'utilise ni SVG, ni `wwLib.useIcons()`, ni Icon Library WeWeb, ni plugin compagnon.

## Préparer les assets dans WeWeb

Depuis le package officiel `fontawesome-pro-7.2.0-web`, charger ces fichiers dans `Assets → Files`, puis utiliser **Set path** avec les chemins exacts suivants :

```text
/files/fontawesome/css/fontawesome.min.css
/files/fontawesome/css/solid.min.css
/files/fontawesome/css/regular.min.css
/files/fontawesome/css/light.min.css
/files/fontawesome/css/thin.min.css

/files/fontawesome/webfonts/fa-solid-900.woff2
/files/fontawesome/webfonts/fa-regular-400.woff2
/files/fontawesome/webfonts/fa-light-300.woff2
/files/fontawesome/webfonts/fa-thin-100.woff2
```

Charger également [`assets/fontawesome-classic.min.css`](./assets/fontawesome-classic.min.css) avec ce chemin :

```text
/files/fontawesome/css/fontawesome-classic.min.css
```

Les fichiers CSS officiels conservent leurs références `../webfonts/...`; aucune réécriture n'est nécessaire.

> Les fichiers Font Awesome Pro ne sont volontairement pas versionnés dans ce dépôt. Leur stockage et leur diffusion doivent respecter la licence Font Awesome de l'organisation.

## Propriétés

| Propriété | Description | Défaut |
| --- | --- | --- |
| `iconName` | Nom anglais (`envelope`) ou nom préfixé (`fa-envelope`) | `envelope` |
| `variant` | `solid`, `regular`, `light` ou `thin` | `solid` |
| `fontSize` | Taille en pixels | `16` |
| `color` | Couleur CSS gérée par WeWeb | `#000000` |

Le style ne doit jamais être inclus dans le nom. `fa-light fa-envelope` est donc invalide.

## Fonctionnement du chargement CSS

Au montage, une instance ajoute au document de rendu :

```html
<link
  id="ww-fa-icon-fontawesome-7-classic"
  rel="stylesheet"
  href="/files/fontawesome/css/fontawesome-classic.min.css"
>
```

Les instances suivantes réutilisent ce lien. Le document propriétaire de la racine est utilisé afin de viser le canvas WeWeb plutôt que le document parent du Studio.

## Développement local

Prérequis : Node.js 18 ou supérieur.

```bash
npm install
npm test
npm run serve
```

Autoriser ensuite le certificat HTTPS local et ajouter le composant comme **Local Element** dans le Dev Editor WeWeb.

## Vérification dans le Studio

1. Ajouter quatre instances avec le nom `envelope`.
2. Sélectionner Solid, Regular, Light et Thin.
3. Vérifier dans Network que le point d'entrée CSS et les quatre WOFF2 répondent sans 404.
4. Vérifier qu'un seul lien portant l'ID `ww-fa-icon-fontawesome-7-classic` existe dans le document du canvas.
5. Tester `fa-envelope`, un binding de nom, les états de couleur/taille et un lien WeWeb.
6. Confirmer que `fa-light fa-envelope` ne rend rien.

## Bonnes pratiques

L'inventaire détaillé des conventions étudiées et appliquées est disponible dans [`docs/CODED_COMPONENT_BEST_PRACTICES.md`](./docs/CODED_COMPONENT_BEST_PRACTICES.md).
