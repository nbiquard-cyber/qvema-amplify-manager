import { useState, useEffect, useMemo } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import {
  Home, BookOpen, Video, Users, ChevronDown, ChevronRight, ChevronLeft, Search,
  CheckCircle, Clock, Calendar, UserCheck, Film, Eye, Pen, Package,
  ArrowRight, X
} from "lucide-react";

// ──────────────────────────────────────────
// DATA
// ──────────────────────────────────────────

const coaches = [
  { id: 1, name: "Ambassadeur QVEMA", specialty: "Introduction / Bienvenue", modules: [0] },
  { id: 2, name: "Arnaud Touati", specialty: "Juridique / Corporate", modules: [0, 6] },
  { id: 3, name: "Anand Candassamy", specialty: "IA / Tech", modules: [0, 1, 2, 3, 4, 5, 7] },
  { id: 4, name: "Frédéric Mazella", specialty: "Entrepreneuriat / Stratégie", modules: [1] },
  { id: 5, name: "David Brauman", specialty: "Mindset / Développement", modules: [1] },
  { id: 6, name: "Hugo Dessaint", specialty: "Communauté / Réseau", modules: [1, 5] },
  { id: 7, name: "Taïg Khris", specialty: "Validation marché / PMF", modules: [2] },
  { id: 8, name: "Maud Caillaux", specialty: "Branding / Marketing / Offre", modules: [3] },
  { id: 9, name: "David Gordon", specialty: "Contenu / Copywriting", modules: [3] },
  { id: 10, name: "Maxime Blondel", specialty: "Marketing digital / Acquisition", modules: [3, 5] },
  { id: 11, name: "Benjamin Gaignault", specialty: "Pricing / Modèle éco / Finance", modules: [4] },
  { id: 12, name: "Julien Tokarz", specialty: "Comptabilité / Finance opérationnelle", modules: [4, 5] },
  { id: 13, name: "Caroline Fagnet", specialty: "Vente / Commercial", modules: [5] },
  { id: 14, name: "Laurent Combalbert", specialty: "Négociation", modules: [5] },
  { id: 15, name: "Sami Biasoni", specialty: "Business plan / Investissement", modules: [6] },
  { id: 16, name: "Raphael Girardin", specialty: "Pitch / Prise de parole", modules: [7] },
  { id: 17, name: "Eric Larchevêque", specialty: "", modules: [] },
  { id: 18, name: "Marc Simoncini", specialty: "", modules: [] },
  { id: 19, name: "Alice Lhabouz", specialty: "", modules: [] },
  { id: 20, name: "Jean-Michel Karam", specialty: "", modules: [] },
];

const allModules = [
  {
    id: 0, name: "Bienvenue — Votre rampe de lancement", duration: "1h30", icon: "🚪",
    intervenants: "Juridique (coach QVEMA)",
    chapters: [
      { id: "0-1", name: "Activation — Votre premier pas d'entrepreneur", items: [
        { id: "v001", type: "COURS", num: "1", title: "Bienvenue — Là où le Bootcamp va vous emmener", duration: "5 min", formateur: "Ambassadeur QVEMA", format: "Face caméra" },
        { id: "e001", type: "Exercice", title: "Votre point de départ", duration: "10 min" },
        { id: "v002", type: "COURS", num: "1bis", title: "Pourquoi la communauté QVEMA Amplify va faire la différence", duration: "3 min", formateur: "Ambassadeur QVEMA", format: "Face caméra" },
        { id: "a001", type: "Activité", title: "Présentez-vous sur la communauté", duration: "10 min" },
        { id: "v003", type: "COURS", num: "2", title: "Vous allez y arriver — et voici pourquoi", duration: "5 min", formateur: "Ambassadeur QVEMA", format: "Face caméra + animations" },
        { id: "me001", type: "Micro-exercice", title: "Votre motivation en 1 phrase", duration: "5 min" },
        { id: "a002", type: "Activité", title: "Découvrez les premiers projets de votre promotion", duration: "7 min" },
      ]},
      { id: "0-2", name: "S'organiser pour tenir la distance", items: [
        { id: "v004", type: "COURS", num: "3", title: "Comment tirer le maximum du Bootcamp", duration: "7 min", formateur: "Ambassadeur QVEMA", format: "Face caméra + animations" },
        { id: "e002", type: "Exercice", title: "Mon agenda + mon point d'appui", duration: "20 min" },
        { id: "q001", type: "QCM", title: "QCM 1 — 5 questions sur les cours 1 à 3", duration: "5 min" },
      ]},
      { id: "0-3", name: "Votre cadre juridique en 10 minutes", items: [
        { id: "v005", type: "COURS", num: "4", title: "Quel statut choisir et quand se déclarer", duration: "8 min", formateur: "Arnaud Touati", format: "Partage d'écran avec arbre de décision" },
        { id: "e003", type: "Exercice", title: "Mon statut probable", duration: "5 min" },
        { id: "q002", type: "QCM", title: "QCM 2 — 5 questions sur le cours 4", duration: "5 min" },
        { id: "v006", type: "Capsule IA", num: "5", title: "L'IA dans ce module — configurer votre assistant", duration: "5 min", formateur: "Anand Candassamy", format: "Capsule IA" },
      ]},
    ],
  },
  {
    id: 1, name: "Comprendre pourquoi vous voulez entreprendre et définir votre terrain de jeu", duration: "2h vidéo · 5-6h total", icon: "🧭",
    intervenants: "Mindset / développement entrepreneurial",
    chapters: [
      { id: "1-1", name: "Vous pouvez commencer aujourd'hui — même sans idée parfaite", items: [
        { id: "v101", type: "COURS", num: "1", title: "Les façons de se lancer — trouvez la vôtre", duration: "10 min", formateur: "Frédéric Mazella", format: "Face caméra" },
        { id: "me101", type: "Micro-exercice", title: "Mon angle d'attaque", duration: "3 min" },
        { id: "v102", type: "COURS", num: "2", title: "Pourquoi c'est maintenant ou jamais", duration: "8 min", formateur: "Frédéric Mazella", format: "Face caméra" },
        { id: "me102", type: "Micro-exercice", title: "Ma situation aujourd'hui", duration: "3 min" },
        { id: "v103", type: "COURS", num: "3", title: "De l'idée floue au premier test — décryptage d'un vrai cas", duration: "20 min", formateur: "Frédéric Mazella", format: "Face caméra + animations" },
        { id: "a101", type: "Retour d'expérience", title: "Témoignage vidéo entrepreneur QVEMA", duration: "10 min" },
        { id: "e101", type: "Exercice", title: "Mon inventaire de départ", duration: "45 min" },
        { id: "a102", type: "Activité", title: "Partagez votre angle d'attaque", duration: "5 min" },
        { id: "q101", type: "QCM", title: "QCM 1 — 5 questions sur les cours 1 à 3", duration: "10 min" },
      ]},
      { id: "1-2", name: "Savoir pourquoi vous faites ça — et poser vos limites", items: [
        { id: "v104", type: "COURS", num: "4", title: "Ce qui pousse vraiment les entrepreneurs — trouvez votre moteur", duration: "12 min", formateur: "David Brauman", format: "Face caméra" },
        { id: "me103", type: "Micro-exercice", title: "Mes 2 moteurs + 1 action terrain", duration: "5 min" },
        { id: "v105", type: "COURS", num: "5", title: "Entreprendre sans tout risquer — posez vos limites", duration: "12 min", formateur: "David Brauman", format: "Face caméra" },
        { id: "me104", type: "Micro-exercice", title: "Mes lignes rouges + mes règles du jeu", duration: "5 min" },
        { id: "e102", type: "Exercice", title: "Mon moteur + ma première action terrain AUJOURD'HUI", duration: "45 min" },
        { id: "q102", type: "QCM", title: "QCM 2 — 5 questions sur les cours 4 et 5", duration: "10 min" },
      ]},
      { id: "1-3", name: "Mettre en place une organisation simple pour avancer chaque semaine", items: [
        { id: "v106", type: "COURS", num: "6", title: "La motivation ne suffit pas — mettez des rituels à la place", duration: "7 min", formateur: "David Brauman", format: "Face caméra" },
        { id: "me105", type: "Micro-exercice", title: "Installez vos 4 rituels", duration: "5 min" },
        { id: "v107", type: "COURS", num: "7", title: "Avancer par semaine — 3 objectifs concrets et s'y tenir", duration: "7 min", formateur: "Frédéric Mazella", format: "Face caméra + animations" },
        { id: "me106", type: "Micro-exercice", title: "Mes 3 objectifs de cette semaine", duration: "3 min" },
        { id: "v108", type: "COURS", num: "8", title: "Votre tableau de bord — cockpit d'entrepreneur en 25 min", duration: "15 min", formateur: "Frédéric Mazella", format: "Atelier live partage d'écran" },
        { id: "v109", type: "COURS", num: "9", title: "Vous n'y arriverez pas seul(e) — comment s'entourer sans budget", duration: "7 min", formateur: "Hugo Dessaint", format: "Face caméra" },
        { id: "me107", type: "Micro-exercice", title: "3 personnes à contacter cette semaine", duration: "3 min" },
        { id: "e103", type: "Exercice", title: "Mon tableau de bord + mon plan 4 semaines + 3 micro-actions", duration: "60 min" },
        { id: "a103", type: "Activité", title: "Partagez votre plan 4 semaines", duration: "5 min" },
        { id: "q103", type: "QCM", title: "QCM 3 — 5 questions sur les cours 6 à 9", duration: "10 min" },
        { id: "v110", type: "Capsule IA", num: "10", title: "L'IA dans ce module — clarifier votre vision et brainstormer", duration: "10 min", formateur: "Anand Candassamy", format: "Capsule IA" },
      ]},
    ],
  },
  {
    id: 2, name: "Trouver un vrai problème à résoudre et vérifier que des gens veulent payer", duration: "2h30 vidéo · 6-8h total", icon: "🔍",
    intervenants: "Validation marché / product-market fit",
    chapters: [
      { id: "2-1", name: "Identifier un problème que des gens veulent vraiment résoudre", items: [
        { id: "v201", type: "COURS", num: "1", title: "Comment savoir si votre problème vaut le coup d'être résolu", duration: "15 min", formateur: "Taïg Khris", format: "Face caméra" },
        { id: "me201", type: "Micro-exercice", title: "Mon problème en 1 phrase", duration: "5 min" },
        { id: "v202", type: "COURS", num: "2", title: "Utilisateur, payeur, prescripteur — comprendre qui décide", duration: "12 min", formateur: "Taïg Khris", format: "Face caméra + animations" },
        { id: "me202", type: "Micro-exercice", title: "Mon triptyque problème/solution/utilisateur", duration: "5 min" },
        { id: "v203", type: "COURS", num: "3", title: "Les façons de monétiser un business — trouvez celle qui colle", duration: "18 min", formateur: "Taïg Khris", format: "Face caméra + schémas" },
        { id: "e201", type: "Exercice", title: "Ma fiche problème complète", duration: "30 min" },
        { id: "a201", type: "Activité", title: "Postez votre problème reformulé", duration: "5 min" },
        { id: "q201", type: "QCM", title: "QCM 1", duration: "10 min" },
      ]},
      { id: "2-2", name: "Comprendre qui est votre client — une vraie personne, pas un segment", items: [
        { id: "v204", type: "COURS", num: "4", title: "Définir votre persona — le portrait-robot de votre client", duration: "15 min", formateur: "Taïg Khris", format: "Face caméra" },
        { id: "me203", type: "Micro-exercice", title: "Mon persona en 10 questions", duration: "10 min" },
        { id: "v205", type: "COURS", num: "5", title: "Déclencheur, frein et solution actuelle", duration: "12 min", formateur: "Taïg Khris", format: "Face caméra" },
        { id: "me204", type: "Micro-exercice", title: "3 déclencheurs et 3 freins", duration: "5 min" },
        { id: "v206", type: "COURS", num: "6", title: "Trouver votre niche — atelier avec 4 cas concrets", duration: "18 min", formateur: "Taïg Khris", format: "Face caméra + cas" },
        { id: "e202", type: "Exercice", title: "Ma fiche persona complète", duration: "45 min" },
        { id: "q202", type: "QCM", title: "QCM 2", duration: "10 min" },
      ]},
      { id: "2-3", name: "Valider votre idée sur le terrain — parler à de vrais gens", items: [
        { id: "v207", type: "COURS", num: "7", title: "Comment mener une vraie interview client — les 3 erreurs fatales", duration: "15 min", formateur: "Taïg Khris", format: "Face caméra" },
        { id: "me205", type: "Micro-exercice", title: "Mes 5 questions + 5 contacts", duration: "10 min" },
        { id: "v208", type: "COURS", num: "8", title: "Créer une page simple pour tester l'intérêt", duration: "10 min", formateur: "Anand Candassamy", format: "Partage d'écran" },
        { id: "e203", type: "Exercice", title: "Mon plan de validation terrain", duration: "30 min" },
        { id: "a202", type: "Activité", title: "Partagez vos premiers retours terrain", duration: "5 min" },
        { id: "q203", type: "QCM", title: "QCM 3", duration: "10 min" },
        { id: "v209", type: "Capsule IA", num: "9", title: "Utiliser l'IA pour préparer vos interviews et analyser vos retours", duration: "10 min", formateur: "Anand Candassamy", format: "Capsule IA" },
      ]},
    ],
  },
  {
    id: 3, name: "Créer votre marque, vos premiers signaux d'intérêt et constituer une liste", duration: "3h vidéo · 10-12h total", icon: "📡",
    intervenants: "Branding / identité visuelle, marketing digital",
    chapters: [
      { id: "3-1", name: "Créer votre marque — nom, logo et première identité visuelle", items: [
        { id: "v301", type: "COURS", num: "1", title: "Comment trouver un nom de marque — les 5 méthodes", duration: "10 min", formateur: "Maud Caillaux", format: "Face caméra" },
        { id: "me301", type: "Micro-exercice", title: "10 noms candidats + sélection", duration: "10 min" },
        { id: "v302", type: "COURS", num: "2", title: "Créer un logo et une identité visuelle en 2h avec l'IA", duration: "12 min", formateur: "Anand Candassamy", format: "Partage d'écran" },
        { id: "me302", type: "Micro-exercice", title: "Mon logo + ma palette", duration: "15 min" },
        { id: "v303", type: "COURS", num: "3", title: "Atelier guidé — de zéro à une identité de marque complète", duration: "20 min", formateur: "Anand Candassamy", format: "Atelier live" },
        { id: "e301", type: "Exercice", title: "Ma charte de marque", duration: "45 min" },
        { id: "q301", type: "QCM", title: "QCM 1", duration: "10 min" },
      ]},
      { id: "3-2", name: "Créer du contenu simple et crédible pour générer de la confiance", items: [
        { id: "v304", type: "COURS", num: "4", title: "Le contenu qui génère de la confiance", duration: "8 min", formateur: "David Gordon", format: "Face caméra" },
        { id: "me303", type: "Micro-exercice", title: "Mes 3 types de contenu", duration: "5 min" },
        { id: "v305", type: "COURS", num: "5", title: "Utiliser l'IA pour créer du contenu plus vite", duration: "10 min", formateur: "Anand Candassamy", format: "Partage d'écran" },
        { id: "me304", type: "Micro-exercice", title: "3 contenus générés avec l'IA", duration: "15 min" },
        { id: "v306", type: "COURS", num: "6", title: "Atelier live — rédiger 3 posts + 10 messages + 2 scripts", duration: "20 min", formateur: "Maxime Blondel", format: "Atelier live" },
        { id: "e302", type: "Exercice", title: "Mon kit de contenu complet", duration: "60 min" },
        { id: "q302", type: "QCM", title: "QCM 2", duration: "10 min" },
      ]},
      { id: "3-3", name: "Activer votre réseau de façon authentique", items: [
        { id: "v307", type: "COURS", num: "7", title: "Cartographier votre marché accessible", duration: "10 min", formateur: "Maxime Blondel", format: "Face caméra" },
        { id: "me305", type: "Micro-exercice", title: "Ma carte de marché", duration: "10 min" },
        { id: "v308", type: "COURS", num: "8", title: "Construire un réseau utile pour votre projet", duration: "10 min", formateur: "Maud Caillaux", format: "Face caméra" },
        { id: "me306", type: "Micro-exercice", title: "Mes 10 contacts stratégiques", duration: "10 min" },
        { id: "v309", type: "COURS", num: "9", title: "Un système de prise de contact simple", duration: "12 min", formateur: "Maud Caillaux", format: "Face caméra" },
        { id: "me307", type: "Micro-exercice", title: "Mes 3 scripts de contact", duration: "10 min" },
        { id: "v310", type: "COURS", num: "10", title: "Construire un réseau avant d'avoir un produit", duration: "10 min", formateur: "Maud Caillaux", format: "Face caméra" },
        { id: "me308", type: "Micro-exercice", title: "Mon plan réseau 2 semaines", duration: "5 min" },
        { id: "e303", type: "Exercice", title: "Mon plan d'activation réseau", duration: "45 min" },
        { id: "q303", type: "QCM", title: "QCM 3", duration: "10 min" },
      ]},
      { id: "3-4", name: "Créer une première offre de test et mesurer l'intention", items: [
        { id: "v311", type: "COURS", num: "11", title: "Les 4 façons de tester si les gens veulent vraiment payer", duration: "12 min", formateur: "Maud Caillaux", format: "Face caméra" },
        { id: "me309", type: "Micro-exercice", title: "Mon test d'intérêt", duration: "10 min" },
        { id: "v312", type: "COURS", num: "12", title: "Écrire une promesse qui donne envie", duration: "10 min", formateur: "David Gordon", format: "Face caméra" },
        { id: "me310", type: "Micro-exercice", title: "Ma promesse en 1 phrase", duration: "5 min" },
        { id: "v313", type: "COURS", num: "13", title: "Décryptage de vraies pages de test — ce qui marche, ce qui ne marche pas", duration: "15 min", formateur: "Maud Caillaux", format: "Partage d'écran" },
        { id: "me311", type: "Micro-exercice", title: "Mon brouillon de page de test", duration: "15 min" },
        { id: "e304", type: "Exercice", title: "Ma page de test publiée", duration: "60 min" },
      ]},
    ],
  },
  {
    id: 4, name: "Construire votre offre, fixer votre prix et comprendre si votre projet est viable", duration: "4h vidéo · 10-12h total", icon: "🛠",
    intervenants: "Pricing / modèle éco, finance / comptabilité, dev produit / IA",
    chapters: [
      { id: "4-1", name: "Construire une offre que les gens ont envie d'acheter", items: [
        { id: "v401", type: "COURS", num: "1", title: "Les 3 niveaux d'offre — entrée, principale, premium", duration: "12 min", formateur: "Benjamin Gaignault", format: "Face caméra" },
        { id: "me401", type: "Micro-exercice", title: "Mes 3 niveaux d'offre", duration: "10 min" },
        { id: "v402", type: "COURS", num: "2", title: "Comment fixer son prix — la méthode par ancrage", duration: "15 min", formateur: "Benjamin Gaignault", format: "Face caméra" },
        { id: "me402", type: "Micro-exercice", title: "Mon prix testé", duration: "10 min" },
        { id: "v403", type: "COURS", num: "3", title: "Étude de cas — transformer un prototype brut en offre vendable", duration: "20 min", formateur: "Benjamin Gaignault", format: "Face caméra + animations" },
        { id: "e401", type: "Exercice", title: "Ma fiche offre complète", duration: "45 min" },
        { id: "q401", type: "QCM", title: "QCM 1", duration: "10 min" },
      ]},
      { id: "4-2", name: "Créer un prototype rapide avec l'IA — sans être développeur", items: [
        { id: "v404", type: "COURS", num: "4", title: "Quel type de prototype selon votre projet", duration: "10 min", formateur: "Benjamin Gaignault", format: "Face caméra" },
        { id: "me403", type: "Micro-exercice", title: "Mon type de prototype choisi", duration: "5 min" },
        { id: "v405", type: "COURS", num: "5", title: "Créer votre page de vente avec l'IA", duration: "12 min", formateur: "Anand Candassamy", format: "Partage d'écran" },
        { id: "me404", type: "Micro-exercice", title: "Ma page de vente brouillon", duration: "15 min" },
        { id: "v406", type: "COURS", num: "6", title: "Configurer le paiement et assembler le parcours client", duration: "8 min", formateur: "Anand Candassamy", format: "Partage d'écran" },
        { id: "me405", type: "Micro-exercice", title: "Mon parcours client schématisé", duration: "5 min" },
        { id: "v407", type: "COURS", num: "7", title: "Atelier guidé — construire un prototype complet avec l'IA", duration: "20 min", formateur: "Anand Candassamy", format: "Atelier live" },
        { id: "e402", type: "Exercice", title: "Mon prototype publié", duration: "60 min" },
        { id: "q402", type: "QCM", title: "QCM 2", duration: "10 min" },
      ]},
      { id: "4-3", name: "Comprendre si votre projet peut vous faire vivre", items: [
        { id: "v408", type: "COURS", num: "8", title: "Chiffre d'affaires vs argent en poche", duration: "10 min", formateur: "Benjamin Gaignault", format: "Face caméra" },
        { id: "me406", type: "Micro-exercice", title: "Mon calcul CA net", duration: "5 min" },
        { id: "v409", type: "COURS", num: "9", title: "Les 3 chiffres que tout entrepreneur doit connaître", duration: "12 min", formateur: "Benjamin Gaignault", format: "Face caméra" },
        { id: "me407", type: "Micro-exercice", title: "Mes 3 chiffres clés", duration: "10 min" },
        { id: "v410", type: "COURS", num: "10", title: "Budget prévisionnel réaliste quand on part de zéro", duration: "10 min", formateur: "Benjamin Gaignault", format: "Face caméra" },
        { id: "me408", type: "Micro-exercice", title: "Mon budget prévisionnel simplifié", duration: "10 min" },
        { id: "e403", type: "Exercice", title: "Mon mini business model", duration: "45 min" },
        { id: "q403", type: "QCM", title: "QCM 3", duration: "10 min" },
      ]},
      { id: "4-4", name: "Administratif, statut juridique et pilotage", items: [
        { id: "v411", type: "COURS", num: "11", title: "Charges sociales, impôts et TVA", duration: "12 min", formateur: "Julien Tokarz", format: "Face caméra" },
        { id: "me409", type: "Micro-exercice", title: "Mon estimation de charges", duration: "10 min" },
        { id: "v412", type: "COURS", num: "12", title: "Piloter sa trésorerie au quotidien", duration: "8 min", formateur: "Julien Tokarz", format: "Face caméra" },
        { id: "me410", type: "Micro-exercice", title: "Mon rituel trésorerie", duration: "5 min" },
        { id: "v413", type: "COURS", num: "13", title: "Séparer compte personnel et compte pro", duration: "8 min", formateur: "Julien Tokarz", format: "Face caméra" },
        { id: "me411", type: "Micro-exercice", title: "Ma checklist administrative", duration: "5 min" },
        { id: "v414", type: "COURS", num: "14", title: "Lire et utiliser un tableau de trésorerie sur 12 mois", duration: "15 min", formateur: "Julien Tokarz", format: "Atelier live partage d'écran" },
        { id: "me412", type: "Micro-exercice", title: "Mon tableau de trésorerie rempli", duration: "15 min" },
      ]},
      { id: "4-5", name: "Intégrer la durabilité comme un argument de vente", items: [
        { id: "v415", type: "COURS", num: "15", title: "Ce que « durable » veut vraiment dire pour un client", duration: "10 min", formateur: "Benjamin Gaignault", format: "Face caméra" },
        { id: "me413", type: "Micro-exercice", title: "Mon argument durabilité", duration: "5 min" },
        { id: "v416", type: "COURS", num: "16", title: "Mesurer son impact sans se noyer dans les indicateurs", duration: "10 min", formateur: "Benjamin Gaignault", format: "Face caméra" },
        { id: "me414", type: "Micro-exercice", title: "Mes 3 indicateurs d'impact", duration: "5 min" },
        { id: "e404", type: "Exercice", title: "Mon audit RSE simplifié", duration: "30 min" },
      ]},
    ],
  },
  {
    id: 5, name: "Trouver vos premiers clients et décrocher vos premières ventes", duration: "4h vidéo · 8-12h total", icon: "💰",
    intervenants: "Vente / négociation, acquisition / growth",
    chapters: [
      { id: "5-1", name: "Apprendre à vendre sans se sentir vendeur", items: [
        { id: "v501", type: "COURS", num: "1", title: "Vendre dès le début — pourquoi c'est indispensable", duration: "12 min", formateur: "Caroline Fagnet", format: "Face caméra" },
        { id: "me501", type: "Micro-exercice", title: "Mon premier argumentaire", duration: "10 min" },
        { id: "v502", type: "COURS", num: "2", title: "À qui parler en premier — la matrice chaleur", duration: "10 min", formateur: "Caroline Fagnet", format: "Face caméra" },
        { id: "me502", type: "Micro-exercice", title: "Ma matrice chaleur remplie", duration: "10 min" },
        { id: "v503", type: "COURS", num: "3", title: "Structure d'un appel de vente efficace", duration: "18 min", formateur: "Caroline Fagnet", format: "Face caméra" },
        { id: "e501", type: "Exercice", title: "Mes 5 premiers appels de vente", duration: "60 min" },
        { id: "q501", type: "QCM", title: "QCM 1", duration: "10 min" },
      ]},
      { id: "5-2", name: "Choisir un canal d'acquisition et le travailler en profondeur", items: [
        { id: "v504", type: "COURS", num: "4", title: "Choisir votre canal d'acquisition principal", duration: "10 min", formateur: "Maxime Blondel", format: "Face caméra" },
        { id: "me503", type: "Micro-exercice", title: "Mon canal choisi + ma raison", duration: "5 min" },
        { id: "v505", type: "COURS", num: "5", title: "Les 3 formats de contenu qui génèrent des prises de contact", duration: "10 min", formateur: "Maxime Blondel", format: "Face caméra" },
        { id: "me504", type: "Micro-exercice", title: "Mes 3 contenus planifiés", duration: "10 min" },
        { id: "v506", type: "COURS", num: "6", title: "Atelier live — calendrier 14 jours + cadence de messages", duration: "18 min", formateur: "Maxime Blondel", format: "Atelier live" },
        { id: "e502", type: "Exercice", title: "Mon calendrier d'acquisition 14 jours", duration: "45 min" },
        { id: "q502", type: "QCM", title: "QCM 2", duration: "10 min" },
      ]},
      { id: "5-3", name: "L'art de la négociation — poser ses limites et défendre sa valeur", items: [
        { id: "v507", type: "COURS", num: "7", title: "Les fondamentaux de la négociation pour un entrepreneur", duration: "12 min", formateur: "Laurent Combalbert", format: "Face caméra" },
        { id: "me505", type: "Micro-exercice", title: "Ma BATNA identifiée", duration: "5 min" },
        { id: "v508", type: "COURS", num: "8", title: "Négocier son prix sans se brader — 5 techniques", duration: "10 min", formateur: "Laurent Combalbert", format: "Face caméra" },
        { id: "me506", type: "Micro-exercice", title: "Mes réponses préparées aux objections", duration: "10 min" },
        { id: "v509", type: "COURS", num: "9", title: "Simulation de négociation — 3 scénarios réels", duration: "15 min", formateur: "Laurent Combalbert", format: "Face caméra" },
        { id: "e503", type: "Exercice", title: "Mon plan de négociation type", duration: "30 min" },
        { id: "q503", type: "QCM", title: "QCM 3", duration: "10 min" },
      ]},
      { id: "5-4", name: "Suivi commercial et relances", items: [
        { id: "v510", type: "COURS", num: "10", title: "Gérer ses prospects — pipeline simple et règle des relances", duration: "10 min", formateur: "Caroline Fagnet", format: "Face caméra" },
        { id: "me507", type: "Micro-exercice", title: "Mon pipeline rempli", duration: "10 min" },
      ]},
      { id: "5-5", name: "Administration des ventes — facturation, délégation, IA", items: [
        { id: "v511", type: "COURS", num: "11", title: "S'entourer pour vendre et livrer", duration: "8 min", formateur: "Hugo Dessaint", format: "Face caméra" },
        { id: "me508", type: "Micro-exercice", title: "Mon équipe idéale", duration: "5 min" },
        { id: "v512", type: "COURS", num: "12", title: "Encaisser proprement — devis, facture, acompte", duration: "12 min", formateur: "Julien Tokarz", format: "Face caméra" },
        { id: "me509", type: "Micro-exercice", title: "Mon template devis + facture", duration: "10 min" },
        { id: "v513", type: "Capsule IA", num: "13", title: "IA pour prospecter, relancer et personnaliser vos offres", duration: "10 min", formateur: "Anand Candassamy", format: "Capsule IA" },
        { id: "me510", type: "Micro-exercice", title: "Mes 5 messages IA personnalisés", duration: "10 min" },
        { id: "v514", type: "COURS", num: "14", title: "Sécuriser la vente et éviter les impayés", duration: "10 min", formateur: "Julien Tokarz", format: "Face caméra" },
        { id: "me511", type: "Micro-exercice", title: "Ma checklist sécurisation", duration: "5 min" },
        { id: "e504", type: "Exercice", title: "Mon système commercial complet", duration: "60 min" },
      ]},
    ],
  },
  {
    id: 6, name: "Structurer votre projet, rédiger votre business plan et comprendre vos options de financement", duration: "3h vidéo · 8-12h total", icon: "📊",
    intervenants: "Finance / investissement, juridique / corporate, levée de fonds",
    chapters: [
      { id: "6-1", name: "Rédiger un business plan convaincant", items: [
        { id: "v601", type: "COURS", num: "1", title: "À quoi sert un business plan — 3 fonctions", duration: "10 min", formateur: "Sami Biasoni", format: "Face caméra" },
        { id: "me601", type: "Micro-exercice", title: "Mon objectif business plan", duration: "5 min" },
        { id: "v602", type: "COURS", num: "2", title: "Introduction au Business Plan — les 10 sections", duration: "15 min", formateur: "Sami Biasoni", format: "Face caméra" },
        { id: "me602", type: "Micro-exercice", title: "Ma structure de business plan", duration: "10 min" },
        { id: "v603", type: "COURS", num: "3", title: "Projections financières — la méthode bottom-up", duration: "15 min", formateur: "Sami Biasoni", format: "Face caméra + animations" },
        { id: "me603", type: "Micro-exercice", title: "Mes projections bottom-up", duration: "15 min" },
        { id: "v604", type: "COURS", num: "4", title: "Projections financières (suite) — e-commerce, B2B et scenarios", duration: "15 min", formateur: "Sami Biasoni", format: "Face caméra + animations" },
        { id: "me604", type: "Micro-exercice", title: "Mes scenarios financiers", duration: "15 min" },
        { id: "v605", type: "COURS", num: "5", title: "Les 5 erreurs qui tuent un business plan", duration: "12 min", formateur: "Sami Biasoni", format: "Face caméra" },
        { id: "e601", type: "Exercice", title: "Mon business plan complet", duration: "120 min" },
        { id: "q601", type: "QCM", title: "QCM 1", duration: "10 min" },
      ]},
      { id: "6-2", name: "Comprendre vos options de financement", items: [
        { id: "v606", type: "COURS", num: "6", title: "Lever des fonds ou non — le test décisif", duration: "10 min", formateur: "Sami Biasoni", format: "Face caméra" },
        { id: "me605", type: "Micro-exercice", title: "Mon diagnostic financement", duration: "5 min" },
        { id: "v607", type: "COURS", num: "7", title: "Les 4 sources de financement accessibles dès le départ", duration: "12 min", formateur: "Sami Biasoni", format: "Face caméra" },
        { id: "me606", type: "Micro-exercice", title: "Mon plan de financement", duration: "10 min" },
        { id: "v608", type: "COURS", num: "8", title: "Financement equity et alternatives — BA, crowdfunding", duration: "10 min", formateur: "Sami Biasoni", format: "Face caméra" },
        { id: "v609", type: "COURS", num: "9", title: "Arbre de décision financement — quel chemin pour votre projet", duration: "15 min", formateur: "Sami Biasoni", format: "Partage d'écran" },
        { id: "me607", type: "Micro-exercice", title: "Ma feuille de route financement", duration: "10 min" },
        { id: "e602", type: "Exercice", title: "Mon dossier de financement", duration: "60 min" },
        { id: "q602", type: "QCM", title: "QCM 2", duration: "10 min" },
      ]},
      { id: "6-3", name: "Protéger votre projet — le pacte d'actionnaires", items: [
        { id: "v610", type: "COURS", num: "10", title: "Pourquoi un pacte d'actionnaires est indispensable", duration: "10 min", formateur: "Arnaud Touati", format: "Face caméra" },
        { id: "me608", type: "Micro-exercice", title: "Mon checklist pacte", duration: "5 min" },
        { id: "v611", type: "COURS", num: "11", title: "Les 8 clauses clés d'un pacte d'actionnaires", duration: "12 min", formateur: "Arnaud Touati", format: "Face caméra" },
        { id: "me609", type: "Micro-exercice", title: "Mes clauses prioritaires", duration: "10 min" },
        { id: "v612", type: "COURS", num: "12", title: "2 études de cas — sans pacte vs avec pacte", duration: "15 min", formateur: "Arnaud Touati", format: "Face caméra" },
        { id: "e603", type: "Exercice", title: "Mon brouillon de pacte", duration: "45 min" },
        { id: "q603", type: "QCM", title: "QCM 3", duration: "10 min" },
      ]},
    ],
  },
  {
    id: 7, name: "Pitcher, convaincre et lancer la suite", duration: "2h30 vidéo · 6-10h total", icon: "🎙",
    intervenants: "Prise de parole / pitch, investissement",
    chapters: [
      { id: "7-1", name: "Construire un dossier de présentation convaincant", items: [
        { id: "v701", type: "COURS", num: "1", title: "La structure d'un dossier en 10-12 slides", duration: "12 min", formateur: "Raphael Girardin", format: "Face caméra" },
        { id: "me701", type: "Micro-exercice", title: "Ma structure de deck", duration: "10 min" },
        { id: "v702", type: "COURS", num: "2", title: "La traction qui compte — ce qu'un investisseur veut voir", duration: "10 min", formateur: "Raphael Girardin", format: "Face caméra" },
        { id: "me702", type: "Micro-exercice", title: "Mes chiffres clés", duration: "5 min" },
        { id: "v703", type: "COURS", num: "3", title: "Atelier IA (partie 1) — structurer le contenu de chaque slide", duration: "15 min", formateur: "Anand Candassamy", format: "Atelier live" },
        { id: "me703", type: "Micro-exercice", title: "Mon deck brut", duration: "20 min" },
        { id: "v704", type: "COURS", num: "4", title: "Atelier IA (partie 2) — design, mise en forme et erreurs à éviter", duration: "15 min", formateur: "Anand Candassamy", format: "Atelier live" },
        { id: "e701", type: "Exercice", title: "Mon deck finalisé", duration: "60 min" },
        { id: "q701", type: "QCM", title: "QCM 1", duration: "10 min" },
      ]},
      { id: "7-2", name: "Pitcher avec conviction en 3 minutes", items: [
        { id: "v705", type: "COURS", num: "5", title: "Deux façons de pitcher — par l'histoire ou par les chiffres", duration: "10 min", formateur: "Raphael Girardin", format: "Face caméra" },
        { id: "me704", type: "Micro-exercice", title: "Mon script de pitch", duration: "10 min" },
        { id: "v706", type: "COURS", num: "6", title: "Les 10 questions que tout interlocuteur va poser", duration: "10 min", formateur: "Raphael Girardin", format: "Face caméra" },
        { id: "me705", type: "Micro-exercice", title: "Mes réponses préparées", duration: "10 min" },
        { id: "v707", type: "COURS", num: "7", title: "Simulation de pitch commentée en temps réel", duration: "15 min", formateur: "Raphael Girardin", format: "Face caméra" },
        { id: "v708", type: "COURS", num: "8", title: "Gérer les objections, le stress et le Q&A", duration: "12 min", formateur: "Raphael Girardin", format: "Face caméra" },
        { id: "me706", type: "Micro-exercice", title: "Mon plan anti-stress", duration: "5 min" },
        { id: "e702", type: "Exercice", title: "Mon pitch filmé + feedback", duration: "45 min" },
        { id: "q702", type: "QCM", title: "QCM 2", duration: "10 min" },
      ]},
      { id: "7-3", name: "Le Challenge QVEMA Amplify — présentez votre projet devant un jury", items: [
        { id: "v709", type: "COURS", num: "9", title: "Se préparer pour le jour J — gestion du stress, derniers ajustements", duration: "8 min", formateur: "Raphael Girardin", format: "Face caméra" },
        { id: "me707", type: "Micro-exercice", title: "Mon plan jour J", duration: "10 min" },
        { id: "v710", type: "COURS", num: "10", title: "Les critères d'évaluation — jury investisseur ET format TV", duration: "10 min", formateur: "Raphael Girardin", format: "Face caméra" },
      ]},
    ],
  },
];

// ──────────────────────────────────────────
// HELPERS
// ──────────────────────────────────────────

const STATUSES = ["À planifier", "Planifié", "En tournage", "En post-prod", "Livré"];
const STATUS_COLORS = {
  "À planifier": "bg-gray-100 text-gray-700",
  "Planifié": "bg-blue-100 text-blue-700",
  "En tournage": "bg-yellow-100 text-yellow-800",
  "En post-prod": "bg-purple-100 text-purple-700",
  "Livré": "bg-green-100 text-green-700",
};
const TYPE_COLORS = {
  "COURS": "bg-blue-100 text-blue-800",
  "Exercice": "bg-emerald-100 text-emerald-800",
  "Micro-exercice": "bg-amber-100 text-amber-800",
  "Activité": "bg-violet-100 text-violet-800",
  "QCM": "bg-rose-100 text-rose-800",
  "Capsule IA": "bg-cyan-100 text-cyan-800",
  "Retour d'expérience": "bg-orange-100 text-orange-800",
};
const MODULE_COLORS = ["#F97316","#3B82F6","#10B981","#8B5CF6","#EC4899","#F59E0B","#06B6D4","#EF4444"];

function getAllVideos() {
  const vids = [];
  allModules.forEach(m => m.chapters.forEach(ch => ch.items.forEach(it => {
    if (it.type === "COURS" || it.type === "Capsule IA") vids.push({ ...it, moduleId: m.id, moduleName: m.name, chapterName: ch.name });
  })));
  return vids;
}

// ──────────────────────────────────────────
// MAIN APP
// ──────────────────────────────────────────

export default function App() {
  const [page, setPage] = useState("dashboard");
  const [search, setSearch] = useState("");
  const [filterModule, setFilterModule] = useState("all");
  const [filterCoach, setFilterCoach] = useState("all");
  const [expanded, setExpanded] = useState({});
  const [videoData, setVideoData] = useState({});
  const [coachData, setCoachData] = useState({}); // { coachName: { date, time, filmDuration } }
  const [selectedCoach, setSelectedCoach] = useState(null);

  const allVideos = useMemo(() => getAllVideos(), []);

  const toggle = (id) => setExpanded(p => ({ ...p, [id]: !p[id] }));

  const updateVideo = (id, field, value) => {
    setVideoData(p => ({ ...p, [id]: { ...p[id], [field]: value } }));
  };

  const updateCoach = (coachName, field, value) => {
    setCoachData(p => ({ ...p, [coachName]: { ...p[coachName], [field]: value } }));
  };

  const getStatus = (id) => videoData[id]?.status || "À planifier";
  const getNotes = (id) => videoData[id]?.notes || "";
  // Date/time/duration are now derived from coach
  const getCoachDate = (coachName) => coachData[coachName]?.date || "";
  const getCoachTime = (coachName) => coachData[coachName]?.time || "";
  const getCoachFilmDuration = (coachName) => coachData[coachName]?.filmDuration || "";
  // For a video, get its date/time from its coach
  const getVideoDate = (v) => v.formateur ? getCoachDate(v.formateur) : "";
  const getVideoTime = (v) => v.formateur ? getCoachTime(v.formateur) : "";
  const getVideoFilmDuration = (v) => v.formateur ? getCoachFilmDuration(v.formateur) : "";

  // Stats
  const stats = useMemo(() => {
    const s = { total: allVideos.length, "À planifier": 0, "Planifié": 0, "En tournage": 0, "En post-prod": 0, "Livré": 0 };
    allVideos.forEach(v => { s[getStatus(v.id)]++; });
    return s;
  }, [allVideos, videoData]);

  const moduleProgress = useMemo(() => {
    return allModules.map(m => {
      const mvids = allVideos.filter(v => v.moduleId === m.id);
      const done = mvids.filter(v => getStatus(v.id) === "Livré").length;
      return { id: m.id, name: `M${m.id}`, total: mvids.length, done, pct: mvids.length ? Math.round(done / mvids.length * 100) : 0 };
    });
  }, [allVideos, videoData]);

  const filteredVideos = useMemo(() => {
    return allVideos.filter(v => {
      if (filterModule !== "all" && v.moduleId !== parseInt(filterModule)) return false;
      if (filterCoach !== "all" && v.formateur !== filterCoach) return false;
      if (search && !v.title.toLowerCase().includes(search.toLowerCase()) && !v.formateur?.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    });
  }, [allVideos, filterModule, filterCoach, search]);

  const coachWorkload = useMemo(() => {
    return coaches.map(c => {
      const vids = allVideos.filter(v => v.formateur === c.name);
      const done = vids.filter(v => getStatus(v.id) === "Livré").length;
      return { ...c, totalVids: vids.length, done };
    }).sort((a, b) => b.totalVids - a.totalVids);
  }, [allVideos, videoData]);

  const chartData = useMemo(() => [
    { name: "À planifier", value: stats["À planifier"], color: "#9CA3AF" },
    { name: "Planifié", value: stats["Planifié"], color: "#3B82F6" },
    { name: "En tournage", value: stats["En tournage"], color: "#F59E0B" },
    { name: "Post-prod", value: stats["En post-prod"], color: "#8B5CF6" },
    { name: "Livré", value: stats["Livré"], color: "#10B981" },
  ], [stats]);

  // Calendar helpers
  const DAYS_FR = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];
  const MONTHS_FR = ["Janvier","Février","Mars","Avril","Mai","Juin","Juillet","Août","Septembre","Octobre","Novembre","Décembre"];
  const HOURS = Array.from({ length: 13 }, (_, i) => i + 7); // 7h to 19h

  // Scheduled events = one entry per coach who has a date set
  const scheduledCoachSessions = useMemo(() => {
    return coaches.filter(c => getCoachDate(c.name)).map(c => {
      const vids = allVideos.filter(v => v.formateur === c.name);
      return {
        coachId: c.id,
        coachName: c.name,
        specialty: c.specialty,
        date: getCoachDate(c.name),
        time: getCoachTime(c.name) || "09:00",
        filmDuration: parseInt(getCoachFilmDuration(c.name)) || 120,
        videoCount: vids.length,
        modules: [...new Set(vids.map(v => v.moduleId))],
        videos: vids,
      };
    });
  }, [allVideos, coachData]);

  const getMonthDays = (year, month) => {
    const firstDay = new Date(year, month, 1);
    let startDay = firstDay.getDay() - 1;
    if (startDay < 0) startDay = 6;
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const days = [];
    const prevMonthDays = new Date(year, month, 0).getDate();
    for (let i = startDay - 1; i >= 0; i--) days.push({ day: prevMonthDays - i, inMonth: false, date: new Date(year, month - 1, prevMonthDays - i) });
    for (let i = 1; i <= daysInMonth; i++) days.push({ day: i, inMonth: true, date: new Date(year, month, i) });
    const remaining = 42 - days.length;
    for (let i = 1; i <= remaining; i++) days.push({ day: i, inMonth: false, date: new Date(year, month + 1, i) });
    return days;
  };

  const getWeekDays = (date) => {
    const d = new Date(date);
    const day = d.getDay();
    const diff = d.getDate() - day + (day === 0 ? -6 : 1);
    const monday = new Date(d.setDate(diff));
    return Array.from({ length: 7 }, (_, i) => {
      const dd = new Date(monday);
      dd.setDate(monday.getDate() + i);
      return dd;
    });
  };

  const fmtDate = (d) => {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  };

  const sessionsForDate = (dateStr) => scheduledCoachSessions.filter(s => s.date === dateStr);

  const navigateCal = (dir) => {
    const d = new Date(calDate);
    if (calView === "month") d.setMonth(d.getMonth() + dir);
    else d.setDate(d.getDate() + dir * 7);
    setCalDate(d);
  };

  const goToday = () => setCalDate(new Date());

  // NAV
  // Calendar state
  const [calView, setCalView] = useState("month"); // "month" or "week"
  const [calDate, setCalDate] = useState(new Date());

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: <Home size={20} /> },
    { id: "programme", label: "Programme", icon: <BookOpen size={20} /> },
    { id: "production", label: "Production Vidéo", icon: <Video size={20} /> },
    { id: "calendrier", label: "Calendrier", icon: <Calendar size={20} /> },
    { id: "coachs", label: "Coachs", icon: <Users size={20} /> },
  ];

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* SIDEBAR */}
      <div className="w-56 bg-gray-900 text-white flex flex-col shrink-0">
        <div className="p-5 border-b border-gray-800">
          <h1 className="text-xl font-bold text-orange-500">QVEMA Amplify</h1>
          <p className="text-xs text-gray-400 mt-1">Production Manager</p>
        </div>
        <nav className="flex-1 p-3 space-y-1">
          {navItems.map(n => (
            <button key={n.id} onClick={() => { setPage(n.id); setSearch(""); }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${page === n.id ? "bg-orange-500 text-white font-semibold" : "text-gray-300 hover:bg-gray-800"}`}>
              {n.icon} {n.label}
            </button>
          ))}
        </nav>
        <div className="p-4 border-t border-gray-800 text-xs text-gray-500">
          {allVideos.length} vidéos · {coaches.length} coachs · 8 modules
        </div>
      </div>

      {/* MAIN */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* HEADER */}
        <header className="bg-white border-b px-6 py-4 flex items-center justify-between shrink-0">
          <h2 className="text-xl font-bold text-gray-800">
            {page === "dashboard" && "Dashboard"}{page === "programme" && "Vue du Programme"}
            {page === "production" && "Production Vidéo"}{page === "calendrier" && "Calendrier de Tournage"}{page === "coachs" && "Gestion des Coachs"}
          </h2>
          {(page === "production" || page === "programme" || page === "calendrier") && (
            <div className="flex items-center gap-2 bg-gray-100 rounded-lg px-3 py-2">
              <Search size={16} className="text-gray-400" />
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Rechercher..."
                className="bg-transparent text-sm outline-none w-48" />
              {search && <button onClick={() => setSearch("")}><X size={14} className="text-gray-400" /></button>}
            </div>
          )}
        </header>

        {/* CONTENT */}
        <div className="flex-1 overflow-y-auto p-6">

          {/* ── DASHBOARD ── */}
          {page === "dashboard" && (
            <div className="space-y-6">
              {/* Stats cards */}
              <div className="grid grid-cols-5 gap-4">
                {[
                  { label: "Total vidéos", val: stats.total, sub: "Cours + Capsules IA", color: "text-gray-900", bg: "bg-white" },
                  { label: "À planifier", val: stats["À planifier"], color: "text-gray-600", bg: "bg-white" },
                  { label: "En production", val: stats["Planifié"] + stats["En tournage"] + stats["En post-prod"], color: "text-yellow-600", bg: "bg-yellow-50" },
                  { label: "Livrées", val: stats["Livré"], color: "text-green-600", bg: "bg-green-50" },
                  { label: "Progression", val: `${stats.total ? Math.round(stats["Livré"] / stats.total * 100) : 0}%`, color: "text-orange-600", bg: "bg-orange-50" },
                ].map((c, i) => (
                  <div key={i} className={`${c.bg} p-5 rounded-xl border shadow-sm`}>
                    <p className="text-sm text-gray-500 mb-1">{c.label}</p>
                    <p className={`text-3xl font-bold ${c.color}`}>{c.val}</p>
                    {c.sub && <p className="text-xs text-gray-400 mt-1">{c.sub}</p>}
                  </div>
                ))}
              </div>

              {/* Chart + Module progress */}
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-white rounded-xl border shadow-sm p-5">
                  <h3 className="font-semibold text-gray-800 mb-4">Répartition par statut</h3>
                  <ResponsiveContainer width="100%" height={220}>
                    <BarChart data={chartData}>
                      <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                      <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
                      <Tooltip />
                      <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                        {chartData.map((d, i) => <Cell key={i} fill={d.color} />)}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                <div className="bg-white rounded-xl border shadow-sm p-5">
                  <h3 className="font-semibold text-gray-800 mb-4">Progression par module</h3>
                  <div className="space-y-3">
                    {moduleProgress.map(mp => (
                      <div key={mp.id} className="flex items-center gap-3">
                        <span className="text-xs font-bold w-8 shrink-0" style={{ color: MODULE_COLORS[mp.id] }}>{mp.name}</span>
                        <div className="flex-1 bg-gray-100 rounded-full h-3 overflow-hidden">
                          <div className="h-full rounded-full transition-all" style={{ width: `${mp.pct}%`, backgroundColor: MODULE_COLORS[mp.id] }} />
                        </div>
                        <span className="text-xs text-gray-500 w-16 text-right">{mp.done}/{mp.total}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Coach workload */}
              <div className="bg-white rounded-xl border shadow-sm p-5">
                <h3 className="font-semibold text-gray-800 mb-4">Charge par coach</h3>
                <div className="grid grid-cols-4 gap-3">
                  {coachWorkload.map(c => (
                    <div key={c.id} className="border rounded-lg p-3 hover:border-orange-300 transition-colors">
                      <p className="font-medium text-sm text-gray-800">{c.name}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{c.specialty}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full">{c.totalVids} vidéos</span>
                        <span className="text-xs bg-green-50 text-green-700 px-2 py-0.5 rounded-full">{c.done} livrées</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ── PROGRAMME ── */}
          {page === "programme" && (
            <div className="space-y-4">
              {allModules.map(m => {
                const mExpanded = expanded[`m${m.id}`];
                const mItems = [];
                m.chapters.forEach(ch => ch.items.forEach(it => mItems.push(it)));
                const matchesSearch = !search || mItems.some(it =>
                  it.title.toLowerCase().includes(search.toLowerCase()) ||
                  (it.formateur || "").toLowerCase().includes(search.toLowerCase())
                );
                if (!matchesSearch) return null;

                return (
                  <div key={m.id} className="bg-white rounded-xl border shadow-sm overflow-hidden">
                    <button onClick={() => toggle(`m${m.id}`)}
                      className="w-full flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors text-left">
                      <span className="text-2xl">{m.icon}</span>
                      <div className="flex-1">
                        <p className="font-bold text-gray-800">Module {m.id} — {m.name}</p>
                        <p className="text-xs text-gray-500 mt-0.5">{m.duration} · Intervenants : {m.intervenants}</p>
                      </div>
                      <span className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded-full font-medium">
                        {m.chapters.reduce((acc, ch) => acc + ch.items.filter(i => i.type === "COURS" || i.type === "Capsule IA").length, 0)} vidéos
                      </span>
                      {mExpanded ? <ChevronDown size={20} className="text-gray-400" /> : <ChevronRight size={20} className="text-gray-400" />}
                    </button>

                    {mExpanded && (
                      <div className="border-t">
                        {m.chapters.map(ch => {
                          const chExpanded = expanded[ch.id];
                          return (
                            <div key={ch.id}>
                              <button onClick={() => toggle(ch.id)}
                                className="w-full flex items-center gap-3 px-6 py-3 bg-gray-50 hover:bg-gray-100 text-left border-b">
                                {chExpanded ? <ChevronDown size={16} className="text-gray-400" /> : <ChevronRight size={16} className="text-gray-400" />}
                                <span className="font-semibold text-sm text-gray-700">{ch.name}</span>
                                <span className="text-xs text-gray-400 ml-auto">{ch.items.length} éléments</span>
                              </button>
                              {chExpanded && (
                                <div className="divide-y">
                                  {ch.items.map(it => {
                                    if (search && !it.title.toLowerCase().includes(search.toLowerCase()) && !(it.formateur || "").toLowerCase().includes(search.toLowerCase())) return null;
                                    return (
                                      <div key={it.id} className="flex items-center gap-3 px-8 py-2.5 hover:bg-blue-50/30 transition-colors">
                                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium whitespace-nowrap ${TYPE_COLORS[it.type] || "bg-gray-100"}`}>
                                          {it.type}
                                        </span>
                                        {it.num && <span className="text-xs text-gray-400 font-mono w-6">{it.num}</span>}
                                        <span className="text-sm text-gray-800 flex-1">{it.title}</span>
                                        <span className="text-xs text-gray-500 flex items-center gap-1"><Clock size={12} /> {it.duration}</span>
                                        {it.formateur && <span className="text-xs text-orange-600 font-medium">{it.formateur}</span>}
                                        {it.format && <span className="text-xs text-gray-400 hidden xl:block">{it.format}</span>}
                                        {(it.type === "COURS" || it.type === "Capsule IA") && (
                                          <span className={`text-xs px-2 py-0.5 rounded-full ${STATUS_COLORS[getStatus(it.id)]}`}>
                                            {getStatus(it.id)}
                                          </span>
                                        )}
                                      </div>
                                    );
                                  })}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* ── PRODUCTION ── */}
          {page === "production" && (
            <div className="space-y-4">
              {/* Filters */}
              <div className="flex items-center gap-4 flex-wrap">
                <select value={filterModule} onChange={e => setFilterModule(e.target.value)}
                  className="text-sm border rounded-lg px-3 py-2 bg-white">
                  <option value="all">Tous les modules</option>
                  {allModules.map(m => <option key={m.id} value={m.id}>Module {m.id}</option>)}
                </select>
                <select value={filterCoach} onChange={e => setFilterCoach(e.target.value)}
                  className="text-sm border rounded-lg px-3 py-2 bg-white">
                  <option value="all">Tous les coachs</option>
                  {[...new Set(allVideos.map(v => v.formateur))].sort().map(f => <option key={f} value={f}>{f}</option>)}
                </select>
                <div className="ml-auto flex gap-2">
                  {STATUSES.map(s => (
                    <span key={s} className={`text-xs px-2 py-1 rounded-full ${STATUS_COLORS[s]}`}>
                      {s}: {filteredVideos.filter(v => getStatus(v.id) === s).length}
                    </span>
                  ))}
                </div>
              </div>

              {/* Table */}
              <div className="bg-white rounded-xl border shadow-sm overflow-hidden">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-gray-50 border-b">
                      <th className="text-left px-4 py-3 font-semibold text-gray-600 w-16">Module</th>
                      <th className="text-left px-4 py-3 font-semibold text-gray-600">Cours</th>
                      <th className="text-left px-4 py-3 font-semibold text-gray-600 w-16">Durée</th>
                      <th className="text-left px-4 py-3 font-semibold text-gray-600 w-40">Formateur</th>
                      <th className="text-left px-4 py-3 font-semibold text-gray-600 w-36">Statut</th>
                      <th className="text-left px-4 py-3 font-semibold text-gray-600 w-28">Date</th>
                      <th className="text-left px-4 py-3 font-semibold text-gray-600 w-16">Heure</th>
                      <th className="text-left px-4 py-3 font-semibold text-gray-600 w-40">Notes</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {filteredVideos.map(v => (
                      <tr key={v.id} className="hover:bg-orange-50/30 transition-colors">
                        <td className="px-4 py-2">
                          <span className="inline-block w-7 h-7 rounded-full text-white text-xs font-bold flex items-center justify-center"
                            style={{ backgroundColor: MODULE_COLORS[v.moduleId] }}>
                            {v.moduleId}
                          </span>
                        </td>
                        <td className="px-4 py-2">
                          <p className="font-medium text-gray-800">{v.num && <span className="text-gray-400 mr-1">#{v.num}</span>}{v.title}</p>
                          <p className="text-xs text-gray-400">{v.chapterName}</p>
                        </td>
                        <td className="px-4 py-2 text-gray-600">{v.duration}</td>
                        <td className="px-4 py-2 text-orange-600 font-medium">{v.formateur}</td>
                        <td className="px-4 py-2">
                          <select value={getStatus(v.id)} onChange={e => updateVideo(v.id, "status", e.target.value)}
                            className={`text-xs rounded-full px-2.5 py-1 border-0 font-medium ${STATUS_COLORS[getStatus(v.id)]}`}>
                            {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                          </select>
                        </td>
                        <td className="px-4 py-2">
                          {getVideoDate(v) ? (
                            <span className="text-xs text-gray-700">{new Date(getVideoDate(v) + "T00:00").toLocaleDateString("fr-FR", { day: "2-digit", month: "short" })}</span>
                          ) : (
                            <span className="text-xs text-gray-300">—</span>
                          )}
                        </td>
                        <td className="px-4 py-2">
                          <span className="text-xs text-gray-700">{getVideoTime(v) || "—"}</span>
                        </td>
                        <td className="px-4 py-2">
                          <input type="text" value={getNotes(v.id)} onChange={e => updateVideo(v.id, "notes", e.target.value)}
                            placeholder="Notes..." className="text-xs border rounded px-2 py-1 w-full" />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ── CALENDRIER ── */}
          {page === "calendrier" && (
            <div className="space-y-4">
              {/* Calendar toolbar */}
              <div className="flex items-center justify-between bg-white rounded-xl border shadow-sm px-5 py-3">
                <div className="flex items-center gap-3">
                  <button onClick={() => navigateCal(-1)} className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors">
                    <ChevronLeft size={20} className="text-gray-600" />
                  </button>
                  <button onClick={goToday} className="text-sm px-3 py-1.5 rounded-lg bg-orange-500 text-white font-medium hover:bg-orange-600 transition-colors">
                    Aujourd'hui
                  </button>
                  <button onClick={() => navigateCal(1)} className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors">
                    <ChevronRight size={20} className="text-gray-600" />
                  </button>
                  <h3 className="text-lg font-bold text-gray-800 ml-2">
                    {calView === "month"
                      ? `${MONTHS_FR[calDate.getMonth()]} ${calDate.getFullYear()}`
                      : (() => {
                          const wk = getWeekDays(calDate);
                          return `${wk[0].getDate()} ${MONTHS_FR[wk[0].getMonth()]} — ${wk[6].getDate()} ${MONTHS_FR[wk[6].getMonth()]} ${wk[6].getFullYear()}`;
                        })()
                    }
                  </h3>
                </div>
                <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-0.5">
                  <button onClick={() => setCalView("month")}
                    className={`text-sm px-3 py-1.5 rounded-md transition-colors ${calView === "month" ? "bg-white shadow-sm font-semibold text-gray-800" : "text-gray-500 hover:text-gray-700"}`}>
                    Mois
                  </button>
                  <button onClick={() => setCalView("week")}
                    className={`text-sm px-3 py-1.5 rounded-md transition-colors ${calView === "week" ? "bg-white shadow-sm font-semibold text-gray-800" : "text-gray-500 hover:text-gray-700"}`}>
                    Semaine
                  </button>
                </div>
              </div>

              {/* MONTH VIEW */}
              {calView === "month" && (() => {
                const days = getMonthDays(calDate.getFullYear(), calDate.getMonth());
                const today = fmtDate(new Date());
                return (
                  <div className="bg-white rounded-xl border shadow-sm overflow-hidden">
                    <div className="grid grid-cols-7 border-b">
                      {DAYS_FR.map(d => (
                        <div key={d} className="text-center text-xs font-semibold text-gray-500 py-2 bg-gray-50">{d}</div>
                      ))}
                    </div>
                    <div className="grid grid-cols-7">
                      {days.map((d, i) => {
                        const ds = fmtDate(d.date);
                        const sessions = sessionsForDate(ds);
                        const isToday = ds === today;
                        return (
                          <div key={i}
                            className={`min-h-28 border-b border-r p-1.5 ${d.inMonth ? "bg-white" : "bg-gray-50"} ${isToday ? "ring-2 ring-inset ring-orange-400" : ""}`}
                            onClick={() => { setCalView("week"); setCalDate(d.date); }}>
                            <div className={`text-xs font-medium mb-1 ${isToday ? "bg-orange-500 text-white w-6 h-6 rounded-full flex items-center justify-center" : d.inMonth ? "text-gray-700" : "text-gray-400"}`}>
                              {d.day}
                            </div>
                            <div className="space-y-0.5">
                              {sessions.slice(0, 3).map(s => (
                                <div key={s.coachId}
                                  className="text-xs px-1.5 py-0.5 rounded truncate cursor-default font-medium"
                                  style={{ backgroundColor: "#F9731622", color: "#F97316", borderLeft: "3px solid #F97316" }}
                                  title={`${s.time} — ${s.coachName} (${s.filmDuration}min, ${s.videoCount} vidéos)`}>
                                  <span className="font-normal text-gray-500">{s.time}</span> {s.coachName.split(" ").pop()}
                                </div>
                              ))}
                              {sessions.length > 3 && (
                                <div className="text-xs text-gray-400 pl-1">+{sessions.length - 3} de plus</div>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })()}

              {/* WEEK VIEW */}
              {calView === "week" && (() => {
                const weekDays = getWeekDays(calDate);
                const today = fmtDate(new Date());
                return (
                  <div className="bg-white rounded-xl border shadow-sm overflow-hidden">
                    {/* Header */}
                    <div className="grid grid-cols-8 border-b bg-gray-50">
                      <div className="text-xs text-gray-400 p-2 text-center border-r">Heure</div>
                      {weekDays.map((wd, i) => {
                        const ds = fmtDate(wd);
                        const isToday = ds === today;
                        return (
                          <div key={i} className={`text-center p-2 border-r ${isToday ? "bg-orange-50" : ""}`}>
                            <div className="text-xs text-gray-500">{DAYS_FR[i]}</div>
                            <div className={`text-sm font-bold mt-0.5 ${isToday ? "bg-orange-500 text-white w-7 h-7 rounded-full flex items-center justify-center mx-auto" : "text-gray-700"}`}>
                              {wd.getDate()}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                    {/* Time grid */}
                    <div className="relative">
                      {HOURS.map(h => (
                        <div key={h} className="grid grid-cols-8 border-b" style={{ height: "60px" }}>
                          <div className="text-xs text-gray-400 p-1 text-right pr-2 border-r">{String(h).padStart(2, "0")}:00</div>
                          {weekDays.map((wd, di) => {
                            const ds = fmtDate(wd);
                            const isToday = ds === today;
                            const sessions = sessionsForDate(ds).filter(s => {
                              const hr = parseInt(s.time.split(":")[0]);
                              return hr === h;
                            });
                            return (
                              <div key={di} className={`border-r relative ${isToday ? "bg-orange-50/30" : ""}`}>
                                {sessions.map(s => {
                                  const mins = parseInt(s.time.split(":")[1]) || 0;
                                  const topPx = mins;
                                  const heightPx = Math.max(s.filmDuration, 40);
                                  return (
                                    <div key={s.coachId}
                                      className="absolute left-0.5 right-0.5 rounded-md px-1.5 py-0.5 overflow-hidden cursor-default shadow-sm border border-orange-300"
                                      style={{
                                        top: `${topPx}px`,
                                        height: `${heightPx}px`,
                                        backgroundColor: "#FFF7ED",
                                        zIndex: 10,
                                      }}
                                      title={`${s.time} — ${s.coachName}\n${s.filmDuration}min · ${s.videoCount} vidéos\nModules: ${s.modules.map(m => "M" + m).join(", ")}`}>
                                      <p className="text-xs font-bold truncate text-orange-700">
                                        {s.time} — {s.coachName}
                                      </p>
                                      <p className="text-xs truncate text-gray-600">{s.videoCount} vidéos · {s.filmDuration}min</p>
                                      {heightPx > 50 && (
                                        <p className="text-xs truncate text-gray-400">
                                          {s.modules.map(m => "M" + m).join(", ")}
                                        </p>
                                      )}
                                    </div>
                                  );
                                })}
                              </div>
                            );
                          })}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })()}

              {/* Legend */}
              <div className="bg-white rounded-xl border shadow-sm p-4">
                <div className="flex items-center gap-4 flex-wrap">
                  <span className="text-xs font-semibold text-gray-500">Sessions planifiées :</span>
                  <span className="text-xs text-orange-600 font-medium">
                    {scheduledCoachSessions.length} coach{scheduledCoachSessions.length > 1 ? "s" : ""} planifié{scheduledCoachSessions.length > 1 ? "s" : ""}
                  </span>
                  <span className="text-xs text-gray-400">
                    sur {coaches.length} coachs au total
                  </span>
                  <span className="text-xs text-gray-400 ml-2">
                    Renseigner les dates dans l'onglet Coachs
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* ── COACHS ── */}
          {page === "coachs" && (
            <div className="space-y-6">
              {/* All coaches list with scheduling */}
              <div className="grid grid-cols-2 gap-4">
                {coaches.map(c => {
                  const vids = allVideos.filter(v => v.formateur === c.name);
                  const done = vids.filter(v => getStatus(v.id) === "Livré").length;
                  const isSelected = selectedCoach === c.id;
                  const hasDate = !!getCoachDate(c.name);
                  return (
                    <div key={c.id}
                      className={`rounded-xl border shadow-sm transition-all ${isSelected ? "border-orange-400 ring-2 ring-orange-200" : "border-gray-200"} bg-white`}>
                      {/* Coach header - clickable */}
                      <button onClick={() => setSelectedCoach(isSelected ? null : c.id)}
                        className="w-full text-left p-4 hover:bg-gray-50/50 transition-colors rounded-t-xl">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <p className="font-bold text-gray-800">{c.name}</p>
                            {c.specialty && <p className="text-xs text-gray-500 mt-0.5">{c.specialty}</p>}
                          </div>
                          {vids.length > 0 && (
                            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-orange-100 text-orange-600 font-bold text-xs">
                              {vids.length}
                            </div>
                          )}
                        </div>
                        <div className="flex gap-2 mt-2 flex-wrap">
                          {c.modules.map(mid => (
                            <span key={mid} className="text-xs px-2 py-0.5 rounded-full text-white font-medium"
                              style={{ backgroundColor: MODULE_COLORS[mid] }}>
                              M{mid}
                            </span>
                          ))}
                        </div>
                        {vids.length > 0 && (
                          <div className="flex items-center gap-2 mt-2">
                            <div className="flex-1 bg-gray-100 rounded-full h-1.5 overflow-hidden">
                              <div className="h-full bg-green-500 rounded-full transition-all" style={{ width: `${vids.length ? (done / vids.length * 100) : 0}%` }} />
                            </div>
                            <span className="text-xs text-gray-400">{done}/{vids.length}</span>
                          </div>
                        )}
                      </button>

                      {/* Scheduling row - always visible */}
                      <div className="border-t px-4 py-3 bg-gray-50/50 rounded-b-xl">
                        <div className="flex items-center gap-3">
                          <div className="flex items-center gap-1.5">
                            <Calendar size={14} className="text-gray-400" />
                            <input type="date" value={getCoachDate(c.name)}
                              onChange={e => updateCoach(c.name, "date", e.target.value)}
                              className="text-xs border rounded-lg px-2 py-1.5 bg-white w-36" />
                          </div>
                          <div className="flex items-center gap-1.5">
                            <Clock size={14} className="text-gray-400" />
                            <input type="time" value={getCoachTime(c.name)}
                              onChange={e => updateCoach(c.name, "time", e.target.value)}
                              className="text-xs border rounded-lg px-2 py-1.5 bg-white w-24" />
                          </div>
                          <div className="flex items-center gap-1.5">
                            <Film size={14} className="text-gray-400" />
                            <select value={getCoachFilmDuration(c.name)}
                              onChange={e => updateCoach(c.name, "filmDuration", e.target.value)}
                              className="text-xs border rounded-lg px-2 py-1.5 bg-white">
                              <option value="">Durée</option>
                              <option value="30">30 min</option>
                              <option value="60">1h</option>
                              <option value="90">1h30</option>
                              <option value="120">2h</option>
                              <option value="180">3h</option>
                              <option value="240">4h</option>
                              <option value="360">6h</option>
                              <option value="480">Journée</option>
                            </select>
                          </div>
                          {hasDate && (
                            <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium ml-auto">
                              Planifié
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Detail panel when a coach is selected */}
              {selectedCoach && (() => {
                const c = coaches.find(x => x.id === selectedCoach);
                if (!c) return null;
                const vids = allVideos.filter(v => v.formateur === c.name);
                if (vids.length === 0) return (
                  <div className="bg-white rounded-xl border shadow-sm p-5 text-center text-gray-400">
                    Aucun cours assigné à {c.name} pour le moment.
                  </div>
                );
                return (
                  <div className="bg-white rounded-xl border shadow-sm p-5">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-bold text-lg text-gray-800">Cours de {c.name}</h3>
                      {getCoachDate(c.name) && (
                        <span className="text-sm text-gray-500">
                          Tournage : {new Date(getCoachDate(c.name) + "T00:00").toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" })}
                          {getCoachTime(c.name) && ` à ${getCoachTime(c.name)}`}
                          {getCoachFilmDuration(c.name) && ` · ${parseInt(getCoachFilmDuration(c.name)) >= 60 ? Math.floor(parseInt(getCoachFilmDuration(c.name)) / 60) + "h" + (parseInt(getCoachFilmDuration(c.name)) % 60 ? parseInt(getCoachFilmDuration(c.name)) % 60 : "") : getCoachFilmDuration(c.name) + "min"}`}
                        </span>
                      )}
                    </div>
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b bg-gray-50">
                          <th className="text-left px-3 py-2 font-semibold text-gray-600">Module</th>
                          <th className="text-left px-3 py-2 font-semibold text-gray-600">Cours</th>
                          <th className="text-left px-3 py-2 font-semibold text-gray-600">Durée</th>
                          <th className="text-left px-3 py-2 font-semibold text-gray-600">Format</th>
                          <th className="text-left px-3 py-2 font-semibold text-gray-600">Statut</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y">
                        {vids.map(v => (
                          <tr key={v.id} className="hover:bg-gray-50">
                            <td className="px-3 py-2"><span className="text-xs px-2 py-0.5 rounded-full text-white font-medium" style={{ backgroundColor: MODULE_COLORS[v.moduleId] }}>M{v.moduleId}</span></td>
                            <td className="px-3 py-2 font-medium text-gray-800">{v.title}</td>
                            <td className="px-3 py-2 text-gray-500">{v.duration}</td>
                            <td className="px-3 py-2 text-gray-500">{v.format}</td>
                            <td className="px-3 py-2">
                              <select value={getStatus(v.id)} onChange={e => updateVideo(v.id, "status", e.target.value)}
                                className={`text-xs rounded-full px-2 py-0.5 ${STATUS_COLORS[getStatus(v.id)]}`}>
                                {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                              </select>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                );
              })()}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
