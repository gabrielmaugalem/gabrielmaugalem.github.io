// ===== TES PROJETS =====
// Pour en ajouter un : copie un bloc { ... }, colle-le à la suite avec une virgule entre les deux.
// categorie : "bdd", "web", "prog" ou "reseau"
// lien : le dépôt GitHub ("" si aucun)
// site : l'adresse du site en ligne (facultatif)
// date : quand le projet a été créé, ex. "Novembre 2026" (facultatif)
const PROJETS = [
  {
    categorie: "bdd",
    titre: "SupSimulation",
    description: "Projet de cours de bases de données. Je pars de la base World de MySQL, avec des scripts SQL pour la modifier, une modélisation Merise (MCD, MLD, MPD) et la création d'une nouvelle base, NewWorld.",
    technos: ["MySQL", "SQL", "Merise"],
    lien: ""
  },
  {
    categorie: "web",
    titre: "Projet cinéma",
    date: "Novembre 2026",
    description: "Mini-projet de cours (1WEB), en binôme avec Adem Bourki. Un site de films relié à l'API OMDb : une page d'accueil avec des films à charger au fur et à mesure, une recherche par titre et une fiche détaillée pour chaque film.",
    technos: ["HTML", "CSS", "JavaScript", "API OMDb"],
    lien: "https://github.com/adembourki/mini-projet-cinema-1WEB1----G.MAUGALEM-et-A.BOURKI",
    site: "projets/cinema/code/index.html"
  },
  {
    categorie: "web",
    titre: "La Fabrique",
    date: "Septembre 2026",
    description: "Projet de cours (1HTML) : le site d'une association parisienne d'artisans, avec une boutique en ligne. Pages d'accueil, services, artisans, formations et contact, fiches produits et panier, en HTML et CSS.",
    technos: ["HTML", "CSS"],
    lien: "",
    site: "projets/la-fabrique/asso.html"
  }
];

// ===== TES COMPÉTENCES =====
const COMPETENCES = [
  { nom: "SQL", detail: "Écrire des scripts pour créer et modifier des données" },
  { nom: "MySQL", detail: "Travailler sur une base existante et en créer une nouvelle" },
  { nom: "Merise", detail: "Concevoir une base avec les modèles MCD, MLD et MPD" }
];

// ===== TES CONTACTS ===== (laisse "" pour ne pas afficher)
// CV : dépose cv.pdf dans ce dépôt, puis écris "cv.pdf"
const CONTACTS = {
  "LinkedIn": "",
  "Mon CV": "cv.pdf",
  "E-mail": "maugalem.gabriel@yahoo.com",
  "GitHub": "https://github.com/gabrielmaugalem"
};
