// ===== TES PROJETS =====
// Pour en ajouter un : copie un bloc { ... }, colle-le à la suite avec une virgule entre les deux.
// categorie : "bdd", "web", "prog" ou "reseau"
// lien : "" si le projet n'est pas en ligne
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
    description: "En cours. Projet de cours de développement web (1WEB) : créer la page d'un cinéma en HTML et CSS, avec mes premiers pas en JavaScript.",
    technos: ["HTML", "CSS", "JavaScript", "Vite"],
    lien: ""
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
