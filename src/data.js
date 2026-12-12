// ===== TOUT LE CONTENU SE MODIFIE ICI =====
// Photos : fichiers dans public/photos/ (chemin sans slash initial). CV : public/CV-Sindrot-Baimanana.pdf

export const PROFILE = {
  first: 'Sindrot',
  last: 'Baimanana',
  handle: 'sindrot.b',
  roles: ['Développeur full-stack', 'Intégration IA', 'Master informatique', '3D interactive'],
  headline: 'Je construis des produits web utiles, du backend à l’interface.',
  intro:
    'Étudiant en Master 2 d’informatique à l’ENI de Fianarantsoa, je conçois des applications web et des API avec React, Next.js et Node.js, et j’y intègre de l’intelligence artificielle quand elle apporte une vraie valeur.',
  city: 'Fianarantsoa, Madagascar',
  email: 'sindrot05@gmail.com',
  phone: '038 36 21 809',
  github: 'https://github.com/sindro05',
  cv: 'CV-Sindrot-Baimanana.pdf',
  portrait: 'photos/portrait.png',
  about: 'photos/apropos.png',
}

export const STATS = [
  { n: '6', label: 'Projets réalisés', icon: 'code' },
  { n: '5', label: 'Langues parlées', icon: 'globe' },
  { n: '4', label: 'Années d’études en informatique', icon: 'cap' },
  { n: '15+', label: 'Technologies utilisées', icon: 'stack' },
]

export const SERVICES = [
  { title: 'Développement web', text: 'Sites et applications responsives avec React et Next.js, pensés pour la clarté et la performance.', icon: 'window' },
  { title: 'API et backend', text: 'API REST avec Node.js, Express, FastAPI ou Laravel, bases PostgreSQL et MySQL.', icon: 'server' },
  { title: 'Intelligence artificielle', text: 'Modèles de prédiction, chatbots et analyse d’images intégrés dans des interfaces web.', icon: 'brain' },
  { title: '3D et interactif', text: 'Scènes et visites virtuelles avec Blender et Three.js, optimisées pour le mobile.', icon: 'cube' },
]

export const PROJECTS = [
  {
    id: 'archimind', image: 'photos/archimind.jpg', n: '01', tone: 'blue', title: 'ArchiMind AI',
    text: 'Plateforme de conception architecturale assistée par IA, de la description textuelle à la visite 3D.',
    stack: ['Next.js', 'IA', 'Three.js'], url: 'https://archi-mind-ai-kappa.vercel.app/', host: 'archi-mind-ai-kappa.vercel.app',
  },
  {
    id: 'pied', image: 'photos/pied.jpg', n: '02', tone: 'teal', title: 'Projet IA PIED',
    text: 'Prédiction météorologique par Machine Learning à partir de la température, de l’humidité et des précipitations.',
    stack: ['Python', 'Machine Learning', 'Web'], url: 'https://projet-ia-pied.vercel.app/', host: 'projet-ia-pied.vercel.app',
  },
  {
    id: 'rasoa', image: 'photos/rasoa.jpg', n: '03', tone: 'amber', title: 'Rasoa Production',
    text: 'Site web de Rasoa Production, développé avec React et Node.js.',
    stack: ['React', 'Node.js'], url: 'https://www.rasoa-production.com/', host: 'rasoa-production.com',
  },
]

export const OTHERS = [
  { title: 'Deltaflow', kind: 'Projet de Master', text: 'Suivi et transfert des changements de données entre PostgreSQL et MySQL, avec moteur FastAPI et tableau de bord React sous Docker.', stack: ['FastAPI', 'React', 'Docker'] },
  { title: 'LinguaVerse', kind: 'Plateforme d’apprentissage', text: 'Apprentissage des langues avec contenus vidéo et échanges entre apprenants.', stack: ['Express', 'Prisma', 'Next.js'] },
  { title: 'PagoMada', kind: 'Application de paiement', text: 'API de paiement par QR code avec confirmation sur téléphone.', stack: ['Node.js', 'Express'] },
]

export const CASE = {
  title: 'ArchiMind AI',
  lead: 'Une plateforme qui transforme une description en projet d’architecture présentable.',
  text: 'L’utilisateur décrit son projet en texte. L’application génère des concepts, permet d’éditer les plans en 2D, puis de visualiser et visiter le résultat en 3D, avec analyse des surfaces et estimation des coûts.',
  points: [
    ['Génération de concepts', 'sparkle'],
    ['Édition de plans 2D', 'window'],
    ['Visite 3D', 'cube'],
    ['Surfaces et coûts', 'chart'],
  ],
}

// [nom affiché, fichier dans public/icons/ sans .svg]
export const TECH = {
  Frontend: [['React', 'react'], ['Next.js', 'nextjs'], ['TypeScript', 'typescript'], ['JavaScript', 'javascript'], ['HTML', 'html5'], ['CSS', 'css3']],
  Backend: [['Node.js', 'nodejs'], ['Express', 'express'], ['PHP', 'php'], ['Laravel', 'laravel'], ['Python', 'python'], ['FastAPI', 'fastapi']],
  Données: [['PostgreSQL', 'postgresql'], ['MySQL', 'mysql'], ['Prisma', 'prisma']],
  'IA et 3D': [['TensorFlow', 'tensorflow'], ['PyTorch', 'pytorch'], ['scikit-learn', 'scikitlearn'], ['Blender', 'blender'], ['Three.js', 'threejs']],
  Outils: [['Git', 'git'], ['GitHub', 'github'], ['Docker', 'docker'], ['Linux', 'linux'], ['Figma', 'figma']],
}

export const PATH = [
  { when: '2026 – aujourd’hui', title: 'Master 2 en informatique, ENI Fianarantsoa', text: 'Parcours en développement logiciel, bases de données, systèmes et réseaux.' },
  { when: '2025 – 2026', title: 'Développeur web freelance', text: 'Sites vitrines, boutiques en ligne et applications web pour des clients locaux et internationaux, avec bases de données MySQL et déploiement.' },
  { when: '2024 – 2025', title: 'Stagiaire, Goal Company', text: 'Modélisation sous Blender et visites virtuelles Three.js, optimisées pour un affichage fluide sur mobile.' },
  { when: '2023 – 2024', title: 'Stagiaire développeur web, Rasoa Production', text: 'Applications web complètes avec React et Node.js, intégration d’un chatbot basé sur un modèle de langage et de modèles de classification d’images.' },
]

export const ABOUT = {
  title: 'Un développeur qui aime comprendre avant de coder.',
  text: 'Rigoureux et autonome, j’aime décomposer un problème, choisir l’outil le plus simple qui convienne et livrer quelque chose d’utilisable. Je travaille aussi bien seul qu’en équipe, y compris à l’international.',
  traits: [
    ['Persévérance', 'Je vais au bout, même quand le bug résiste.', 'flame'],
    ['Esprit d’analyse', 'Je cherche la cause avant de corriger.', 'search'],
    ['Apprentissage continu', 'Une nouvelle techno par projet.', 'book'],
  ],
  langs: ['Malagasy (maternelle)', 'Anglais (très bon)', 'Français', 'Espagnol', 'Allemand'],
}
