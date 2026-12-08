export const SECTIONS = [
  ["accueil", "Accueil"],
  ["apropos", "À propos"],
  ["parcours", "Parcours"],
  ["portfolio", "Portfolio"],
  ["contact", "Contact"],
];

const D = {
  nom: "ABDOULAYE YARÉ FALL",
  prenoms: "Abdoulaye",
  nomFamille: "Yaré Fall",
  court: "AYF/WEB",
  photo: import.meta.env.BASE_URL + "/photo.jpg", 
  roles: ["Développeur Web", "Créateur d'interfaces", "Responsable numérique", "Volontaire JOJ Dakar 2026"],
  intro:
    "Je conçois des sites et des outils numériques rapides et soignés. Volontaire aux JOJ Dakar 2026, je pilote aujourd'hui le numérique, les systèmes et l'innovation de l'association Jambaar 2026 du Sénégal.",
  apropos: [
    "Développeur web basé à Dakar, j'aime transformer un besoin concret en une interface claire et en une application fiable.",
    "Mon passage aux Jeux Olympiques de la Jeunesse m'a appris à travailler vite, en équipe et sous pression. Aujourd'hui, je mets cette énergie au service du numérique et de l'innovation.",
  ],
  chiffres: [
    ["JOJ 2026", "Volontaire"],
    ["Jambaar", "Responsable numérique, système et innovation"],
    ["Dakar", "Sénégal"],
  ],
  parcours: [
    {
      quand: "Aujourd'hui",
      titre: "Responsable numérique, système et innovation",
      lieu: "Association des volontaires Jambaar 2026 du Sénégal",
      texte: "Outils numériques, systèmes d'information et projets d'innovation de l'association.",
      tags: ["Numérique", "Systèmes", "Innovation"],
    },
    {
      quand: "2026",
      titre: "Volontaire",
      lieu: "Jeux Olympiques de la Jeunesse, Dakar 2026",
      texte: "Accueil, coordination et soutien opérationnel pendant un événement international.",
      tags: ["Travail d'équipe", "Coordination", "Service"],
    },
  ],
  projets: [
    {
      nom: "Site Jambaar",
      texte: "Vitrine et espace d'information pour les volontaires.",
      tech: ["React", "CSS"],
    },
    {
      nom: "Gestion des volontaires",
      texte: "Suivi des inscriptions, des équipes et des présences.",
      tech: ["React", "Node.js", "MongoDB"],
    },
    {
      nom: "Gestion des colis",
      texte: "Application web de suivi des colis, afin de savoir à tout moment où se trouve chaque colis et de remplacer les registres papier.",
      tech: ["React", "Node.js", "MongoDB"],
    },
  ],
  stack: {
    "Front-end": ["HTML", "CSS", "JavaScript", "React", "Tailwind"],
    "Back-end": ["Node.js", "Express", "API REST", "Java"],
    "Données et outils": ["MongoDB", "MySQL", "Git", "GitHub", "Figma"],
  },
  contact: { email: "abdoulayeyarefall1@gmail.com", tel: "+221 78 186 12 93 / +221 70 983 34 47" },
  liens: [
    ["GitHub", "GitHub", "https://github.com/dudujr271"],
    ["LinkedIn", "LinkedIn", "https://www.linkedin.com/in/TON-PROFIL/"],
    ["WhatsApp", "WhatsApp", "https://wa.me/221709833447"],
  ],
};

export default D;