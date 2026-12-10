# ISTILE Campus

Site vitrine de l'ISTILE réalisé avec React et Vite.

## Lancer le projet

```bash
npm install
npm run dev
```

## Créer la version de production

```bash
npm run build
npm run preview
```

## Organisation

- `src/App.jsx` : chargement et recherche des étudiants.
- `src/components/` : en-tête, accueil, cartes étudiants et pied de page.
- `src/styles.css` : styles et adaptation mobile.
- `public/students.json` : données affichées dans la liste.
- `public/assets/` : logo et vidéo d'accueil.

La recherche accepte les noms, prénoms et filières, sans tenir compte des accents.
