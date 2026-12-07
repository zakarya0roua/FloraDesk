# 🌿 FloraDesk

Application web de gestion d'inventaire pour une pépinière, avec météo intégrée pour adapter l'arrosage.
Projet individuel réalisé à YouCode (brief S3-B8), en **JavaScript Vanilla**, sans framework JS.

## 🔗 Liens

- 🌐 **Application en ligne** : https://zakarya0roua.github.io/FloraDesk/
- 💻 **Dépôt GitHub** : https://github.com/zakarya0roua/FloraDesk
- 📋 **Tableau de suivi (GitHub Projects)** : https://github.com/users/zakarya0roua/projects/9/views/1
- 🎤 **Présentation (Canva)** : [https://www.canva.com/design/DAHdCciYqII/o4QHXbqWXGq79g11yjGdpw/edit](https://www.canva.com/design/DAHdDwjioNw/3f2bH5VET-i4JmM97GcI4w/edit)


## 📸 Captures d'écran

### Tableau de bord et recherche de ville
![Tableau de bord](screenshots/dashboard.webp)

### Météo avec conseil d'arrosage
![Météo](screenshots/meteo.webp)

### Inventaire : recherche, filtre, tri et cartes
![Inventaire](screenshots/inventaire.webp)

### Formulaire d'ajout
![Formulaire d'ajout](screenshots/formulaire-ajout.webp)

### Formulaire de modification
![Formulaire de modification](screenshots/formulaire-modification.webp)

## ✨ Fonctionnalités

- **Tableau de bord** : nombre de références, quantité totale, valeur du stock (DH) et stock critique, mis à jour après chaque ajout, modification ou suppression.
- **Inventaire (CRUD)** : plantes chargées depuis `plants.json` et affichées en cartes ; ajout, modification (formulaire pré-rempli) et suppression avec confirmation.
- **Stock critique** : alerte lorsque la quantité est inférieure ou égale à 5.
- **Validation du formulaire** : nom, catégorie, exposition, quantité (entier positif), prix (nombre positif) et URL d'image (optionnelle), avec messages d'erreur sous chaque champ.
- **Recherche, filtre et tri** : recherche par nom commun ou scientifique, filtre par catégorie, tri par nom, prix et quantité.
- **Météo par ville** : température, précipitations, vent, icône et conseil d'arrosage via Open-Meteo, avec loader et messages d'erreur (ville introuvable, pas de réseau).
- **États vides** : message clair lorsqu'aucune plante ne correspond à la recherche.
- **Responsive et accessible** : balises sémantiques, `label for`, attributs ARIA, navigation au clavier.

## 🛠️ Technologies

- HTML5 sémantique
- Tailwind CSS v4
- JavaScript ES6+ (modules, `async/await`, `map`, `filter`, `reduce`, `find`, `sort`)
- [Axios](https://axios-http.com/)
- [Open-Meteo](https://open-meteo.com/) (Geocoding + Forecast, sans clé API)
- [Vite](https://vite.dev/)
- Git / GitHub, GitHub Projects, GitHub Pages

## 🚀 Lancer le projet

Prérequis : [Node.js](https://nodejs.org/) (version LTS).

```bash
git clone https://github.com/zakarya0roua/FloraDesk.git
cd FloraDesk
npm install
npm run dev
```

Ouvrir ensuite l'adresse affichée dans le terminal (par défaut `http://localhost:5173/FloraDesk/`).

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
├── screenshots/              # captures du README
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
