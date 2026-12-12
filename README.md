# Portfolio de Sindrot Baimanana (React + Vite)

## Lancer
Prérequis : Node.js 18 ou plus.

```bash
npm install
npm run dev
```

## Personnaliser
- Tous les textes, projets, parcours : `src/data.js`
- Photos : `public/photos/` (portrait.png, apropos.png)
- CV téléchargeable : `public/CV-Sindrot-Baimanana.pdf`
- Captures des projets : ajoutez une image dans `public/photos/` puis `image: 'photos/archimind.png'` dans le projet (`src/data.js`)
- Couleurs des deux thèmes (Glace, Soleil) : variables en haut de `src/styles.css`

## Mettre en ligne

```bash
npm run build
```

Le dossier `dist/` est votre site complet.

- **Netlify Drop (le plus rapide)** : https://app.netlify.com/drop, glissez-y le dossier `dist/`.
- **Vercel + GitHub (mises à jour automatiques)** : envoyez ce projet sur GitHub, puis sur https://vercel.com/new importez le dépôt. Vercel détecte Vite tout seul (commande `npm run build`, dossier `dist`).
- **GitHub Pages** : envoyez le contenu de `dist/` dans la branche `gh-pages` ou utilisez une action GitHub.
