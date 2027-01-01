# rmosleh.com

Site personnel de Rachid Mosleh (Professeur R-MOSLEH). Consignes de travail : `CLAUDE.md`. Contenu, pages et formulaires : `SPEC.md`.

## Modifier le contenu

Tout se fait depuis la page `/admin` du site. Après l'enregistrement, GitHub reconstruit le site en une ou deux minutes.

## Travailler sur le code

Il faut Node.js 22 ou plus récent, et Chrome ou Edge pour le PDF du CV.

- `npm ci` installe les outils.
- `npm start` affiche le site sur l'ordinateur.
- `npm run build` construit le site dans `_site`, avec les CV en PDF.

`src/contenu` contient les fiches écrites par l'administration, `src/_data` le profil, le CV et les textes de l'interface, `src/*.njk` les pages. `.github/workflows/publier.yml` publie le site à chaque modification et chaque nuit.
