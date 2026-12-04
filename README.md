# 🌿 FloraDesk

Application web de gestion d'inventaire pour une pépinière, avec météo intégrée pour adapter l'arrosage.
Projet individuel réalisé à YouCode (brief S3-B8) en **JavaScript Vanilla**, sans framework JS.

🔗 **Démo en ligne** : https://zakarya0roua.github.io/NOM-DU-REPO/
📋 **Tableau de suivi GitHub Projects** : https://github.com/users/zakarya0roua/projects/9

## 📸 Captures d'écran

| Desktop (1440px) | Tablette (768px) | Mobile (375px) |
|---|---|---|
| ![Desktop](screenshots/desktop.webp) | ![Tablette](screenshots/tablet.webp) | ![Mobile](screenshots/mobile.webp) |

## ✨ Fonctionnalités

- **Tableau de bord** : nombre de références, quantité totale, valeur du stock (DH) et nombre de stocks critiques, mis à jour après chaque ajout, modification ou suppression.
- **Inventaire (CRUD)** : affichage des plantes en grille de cartes, ajout, modification (formulaire pré-rempli) et suppression avec confirmation.
- **Stock critique** : badge d'alerte lorsque la quantité est inférieure ou égale à 5.
- **Validation du formulaire** : nom, catégorie, exposition, quantité (entier positif), prix (nombre positif) et URL d'image (optionnelle), avec messages d'erreur sous chaque champ.
- **Recherche, filtre et tri** : recherche par nom commun ou scientifique, filtre par catégorie, tri par nom (A-Z / Z-A), prix et quantité.
- **Météo par ville** : température, précipitations, vent, icône et conseil d'arrosage via l'API Open-Meteo, avec loader et messages d'erreur (ville introuvable, pas de réseau).
- **États vides** : message clair lorsqu'aucune plante ne correspond à la recherche.
- **Responsive et accessible** : balises sémantiques, `label for`, attributs ARIA, navigation au clavier.

## 🛠️ Technologies

- HTML5 sémantique
- Tailwind CSS v4
- JavaScript ES6+ (modules, `async/await`, `map`, `filter`, `reduce`, `find`, `sort`)
- [Axios](https://axios-http.com/)
- [Open-Meteo](https://open-meteo.com/) (Geocoding + Forecast, sans clé API)
- [Vite](https://vite.dev/)
- Git / GitHub, GitHub Pages

## 🚀 Lancer le projet

Prérequis : [Node.js](https://nodejs.org/) (version LTS).

```bash
# 1. Cloner le dépôt
git clone https://github.com/zakarya0roua/NOM-DU-REPO.git
cd NOM-DU-REPO

# 2. Installer les dépendances
npm install

# 3. Lancer le serveur de développement
npm run dev
```

Ouvrir ensuite l'adresse affichée dans le terminal (par défaut `http://localhost:5173`).

Autres commandes :

```bash
npm run build     # génère le dossier dist/
npm run preview   # prévisualise le build
npm run deploy    # publie dist/ sur GitHub Pages
```

## 📁 Structure du projet

```
FloraDesk/
├── index.html
├── public/data/plants.json   # données de départ
└── src/js/
    ├── main.js               # point d'entrée et événements
    ├── plants.js             # chargement des données
    ├── affichage.js          # rendu des cartes
    ├── dashboard.js          # KPIs
    ├── validation.js         # validation du formulaire
    ├── filter.js             # recherche, filtre, tri
    ├── weather.js            # appels Open-Meteo
    └── icons.js              # codes météo et icônes
```

## 👤 Auteur

**Zakarya Roua** : [GitHub](https://github.com/zakarya0roua) · [LinkedIn](https://www.linkedin.com/in/zakarya-roua-40542a441)