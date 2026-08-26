export const profile = {
  name: "Maick Dane Nkou",
  role: "Ingénieur Intelligence Artificielle & Machine Learning",
  tagline: "IA générative • Machine Learning • Intégration de modèles • Entraînement • Déploiement • MLOps",
  location: "Brazzaville, République du Congo",
  github: "https://github.com/maick-code",
  githubLabel: "github.com/maick-code",
  quote: "De la donnée au modèle, du modèle à l'application, de l'application au déploiement.",
  summary: [
    "Ingénieur en Génie Numérique spécialisé dans les systèmes numériques, l'intelligence artificielle, le Machine Learning, le développement logiciel et les infrastructures Cloud/DevOps.",
    "Expérience pratique dans la conception de solutions IA de bout en bout, depuis l'acquisition et la préparation des données jusqu'à la sélection, l'entraînement, l'évaluation, l'intégration et le déploiement des modèles.",
    "Maîtrise de l'écosystème Python et des principales bibliothèques de Machine Learning et Deep Learning, avec une expérience concrète dans le développement d'applications intégrant des modèles prédictifs et des API d'intelligence artificielle générative.",
    "Mon approche combine expertise IA + développement logiciel + DevOps, permettant de transformer un modèle ou une API d'IA en solution réellement exploitable.",
  ],
};

export const heroStats = [
  { value: "End-to-End", label: "Cycle de vie IA complet" },
  { value: "Prophet · Gemini", label: "Modèles & APIs en production" },
  { value: "7j / 30j", label: "Horizons de prévision livrés" },
  { value: "95 %", label: "Intervalles de confiance" },
];

export const marqueeItems = [
  "Python",
  "Prophet",
  "TensorFlow",
  "PyTorch",
  "Scikit-learn",
  "Keras",
  "Google Gemini API",
  "Flask",
  "FastAPI-style REST",
  "Pandas",
  "NumPy",
  "Docker",
  "Docker Compose",
  "Linux",
  "Next.js",
  "React",
  "TypeScript",
  "Laravel",
  "PostgreSQL",
  "MySQL",
  "MongoDB",
  "Elasticsearch",
  "Git / GitHub",
  "MLOps",
];

export type SkillGroup = {
  id: string;
  title: string;
  blurb: string;
  icon: string;
  accent: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "ai",
    title: "Intelligence artificielle & Machine Learning",
    blurb: "Du problème métier au modèle validé : conception, entraînement et optimisation.",
    icon: "brain",
    accent: "from-emerald-400 to-teal-500",
    skills: [
      "Machine Learning",
      "Deep Learning",
      "IA générative",
      "Modèles de langage (LLM)",
      "Analyse prédictive",
      "Prévision de séries temporelles",
      "Préparation & nettoyage des données",
      "Feature Engineering",
      "Entraînement & validation",
      "Évaluation & comparaison de modèles",
      "Optimisation des performances",
    ],
  },
  {
    id: "integration",
    title: "Intégration de modèles IA",
    blurb: "Faire vivre les modèles à l'intérieur de vrais produits, via des APIs robustes.",
    icon: "plug",
    accent: "from-cyan-400 to-sky-500",
    skills: [
      "Intégration d'API d'IA",
      "Google Gemini API",
      "API REST",
      "Développement d'applications IA",
      "Services d'inférence",
      "Automatisation des pipelines IA",
      "Intégration IA dans des applications Web",
      "Architecture backend pour solutions IA",
    ],
  },
  {
    id: "training",
    title: "Entraînement & évaluation",
    blurb: "Outillage scientifique et métriques rigoureuses pour mesurer la vraie performance.",
    icon: "chart",
    accent: "from-indigo-400 to-violet-500",
    skills: [
      "Scikit-learn",
      "TensorFlow",
      "Keras",
      "PyTorch",
      "Prophet",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "MAE",
      "RMSE",
      "MAPE",
      "R²",
    ],
  },
  {
    id: "mlops",
    title: "Déploiement & MLOps",
    blurb: "Conteneuriser, automatiser, livrer — le modèle devient un service exploitable.",
    icon: "cube",
    accent: "from-amber-400 to-orange-500",
    skills: [
      "Python / Flask",
      "Docker",
      "Docker Compose",
      "Linux",
      "Git / GitHub / GitLab",
      "API REST",
      "Automatisation des tâches",
      "Conteneurisation",
      "Déploiement d'applications",
      "Architecture de services",
    ],
  },
  {
    id: "software",
    title: "Développement logiciel",
    blurb: "Full-stack complet pour bâtir les interfaces et backends autour de l'IA.",
    icon: "code",
    accent: "from-rose-400 to-pink-500",
    skills: ["Python", "PHP / Laravel", "JavaScript", "TypeScript", "React", "Next.js", "Node.js", "Django", "Flask"],
  },
  {
    id: "data",
    title: "Bases de données",
    blurb: "Stockage relationnel, documentaire et moteur de recherche pour la donnée IA.",
    icon: "database",
    accent: "from-lime-400 to-emerald-500",
    skills: ["PostgreSQL", "MySQL", "MongoDB", "SQLite", "Elasticsearch"],
  },
];

export type Project = {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  repo: string;
  repoLabel: string;
  problem: string;
  solution: string[];
  pipeline: string[];
  architecture: { layer: string; detail: string }[];
  features: string[];
  tech: string[];
  metrics?: { label: string; value: string }[];
  accent: string;
};

export const projects: Project[] = [
  {
    id: "plateforme",
    index: "01",
    title: "Plateforme de prévision de la demande énergétique",
    subtitle: "Solution IA de prévision pour les micro-réseaux ruraux au Congo",
    repo: "https://github.com/maick-code/Plateforme",
    repoLabel: "github.com/maick-code/Plateforme",
    problem:
      "Les opérateurs énergétiques ont besoin de prévoir la demande future afin d'anticiper la production, optimiser les ressources et améliorer la gestion des micro-réseaux.",
    solution: [
      "Collecter les données énergétiques (production & consommation, CSV/JSON)",
      "Récupérer automatiquement les données météorologiques via OpenWeatherMap",
      "Préparer, nettoyer et transformer les données",
      "Entraîner un modèle de prévision Prophet avec régresseurs externes",
      "Générer des prévisions horaires à 7 et 30 jours",
      "Évaluer les performances du modèle (MAE, RMSE, MAPE, R²)",
      "Présenter les résultats dans un tableau de bord Web temps réel",
    ],
    pipeline: [
      "Acquisition des données",
      "Nettoyage & préparation",
      "Analyse des données",
      "Entraînement du modèle",
      "Évaluation",
      "Génération des prévisions",
      "API REST",
      "Tableau de bord Web",
    ],
    architecture: [
      { layer: "Frontend Next.js", detail: "Dashboard React / TypeScript / Tailwind / Recharts" },
      { layer: "API REST Flask", detail: "Routes data, predictions, weather, metrics" },
      { layer: "Moteur ML Prophet", detail: "Entraînement, régresseurs, intervalles 95 %" },
      { layer: "Pipeline Python", detail: "Collectors, weather service, APScheduler" },
      { layer: "Base de données MySQL", detail: "Production | Consommation | Météo | Prévisions" },
    ],
    features: [
      "Prévision de la consommation énergétique",
      "Prévision horaire sur 7 jours",
      "Prévision horaire sur 30 jours",
      "Intervalles de confiance à 95 %",
      "Comparaison valeurs réelles vs prédites",
      "Évaluation MAE, RMSE, MAPE, R²",
      "Régresseurs météo : température, humidité, production",
      "Réentraînement automatisé toutes les 24 h",
      "Génération des prévisions toutes les 6 h",
      "KPIs temps réel & auto-refresh 5 min",
    ],
    tech: [
      "Python",
      "Pandas",
      "NumPy",
      "Prophet",
      "Flask 3.0",
      "APScheduler",
      "MySQL",
      "Next.js 14",
      "React 18",
      "TypeScript",
      "Tailwind CSS",
      "Recharts",
      "Docker",
      "REST API",
      "OpenWeatherMap",
    ],
    metrics: [
      { label: "MAE", value: "Erreur moyenne en kWh" },
      { label: "RMSE", value: "Erreur quadratique" },
      { label: "MAPE", value: "Erreur en pourcentage" },
      { label: "R²", value: "Qualité de prédiction" },
    ],
    accent: "emerald",
  },
  {
    id: "eduassistant",
    index: "02",
    title: "EduAssistant — Chatbot éducatif intelligent",
    subtitle: "Assistant éducatif basé sur l'IA générative (Flask + Google Gemini 1.5 Flash)",
    repo: "https://github.com/maick-code/Chatbot",
    repoLabel: "github.com/maick-code/Chatbot",
    problem:
      "Les étudiants ont besoin d'un accompagnement disponible en continu, capable d'expliquer des concepts, de générer des exercices et de s'adapter à leur niveau réel.",
    solution: [
      "Chatbot conversationnel propulsé par Gemini 1.5 Flash",
      "Interaction temps réel via WebSocket / Flask-SocketIO",
      "Générateur de quiz interactifs avec correction automatique",
      "Moteur de recommandations personnalisées (IA + règles)",
      "Tableau de bord utilisateur & suivi de progression",
      "Persistance des conversations, quiz et réponses",
    ],
    pipeline: [
      "Question de l'étudiant",
      "Prompt engineering",
      "Service IA (ai_service.py)",
      "Google Gemini 1.5 Flash",
      "Post-traitement de la réponse",
      "Persistance SQLAlchemy",
      "Diffusion SocketIO",
      "Interface étudiant",
    ],
    architecture: [
      { layer: "Templates Jinja2 + SocketIO JS", detail: "Chat, quiz, profil, authentification" },
      { layer: "Controllers Flask", detail: "chat.py · quiz.py · recommendations.py · main.py" },
      { layer: "Services IA", detail: "ai_service · quiz_service · recommendation_service" },
      { layer: "Google Generative AI", detail: "Gemini 1.5 Flash — réponses, quiz, contenus" },
      { layer: "SQLite + SQLAlchemy", detail: "Users, quiz, chats — migrations Alembic" },
    ],
    features: [
      "Assistant conversationnel IA",
      "Explication de concepts (maths, IA, physique…)",
      "Génération automatique de quiz",
      "Correction automatique + explications",
      "Génération de contenus pédagogiques",
      "Recommandations personnalisées",
      "Suivi de progression des étudiants",
      "Historique des quiz et conversations",
      "Authentification Flask-Login",
    ],
    tech: [
      "Python",
      "Flask 3.1",
      "Google Gemini API",
      "Flask-SocketIO",
      "Flask-Login",
      "SQLAlchemy",
      "Flask-Migrate",
      "Alembic",
      "SQLite",
      "Jinja2",
      "JavaScript",
    ],
    accent: "cyan",
  },
  {
    id: "ml-lab",
    index: "03",
    title: "Machine Learning & Data Science Lab",
    subtitle: "Travaux pratiques et projets de modélisation prédictive",
    repo: "https://github.com/maick-code",
    repoLabel: "github.com/maick-code",
    problem:
      "Consolider une pratique continue de la data science : de l'exploration des données jusqu'à l'évaluation rigoureuse des modèles.",
    solution: [
      "Analyse exploratoire des données (EDA)",
      "Nettoyage et transformation des données",
      "Feature Engineering",
      "Modélisation prédictive",
      "Classification & régression",
      "Prévision de séries temporelles",
      "Évaluation des modèles & visualisation",
    ],
    pipeline: [
      "Dataset brut",
      "EDA",
      "Nettoyage",
      "Feature Engineering",
      "Modélisation",
      "Validation croisée",
      "Métriques",
      "Visualisation",
    ],
    architecture: [
      { layer: "Exploration", detail: "Pandas · NumPy · Matplotlib" },
      { layer: "Modélisation classique", detail: "Scikit-learn — classification & régression" },
      { layer: "Deep Learning", detail: "TensorFlow · Keras · PyTorch" },
      { layer: "Séries temporelles", detail: "Prophet & modèles statistiques" },
    ],
    features: [
      "Analyse exploratoire des données",
      "Nettoyage et transformation",
      "Feature Engineering",
      "Modélisation prédictive",
      "Classification",
      "Régression",
      "Prévision de séries temporelles",
      "Évaluation des modèles",
      "Visualisation des données",
    ],
    tech: ["Python", "Pandas", "NumPy", "Scikit-learn", "TensorFlow", "Keras", "PyTorch", "Matplotlib"],
    accent: "indigo",
  },
];

export type DemoVideo = {
  id: string;
  projectId: string; // correspond à l'id d'un projet (pour le lien vers la fiche)
  projectTitle: string; // titre affiché sur la carte
  kicker: string; // description courte du contenu de la démo
  /**
   * URL de la vidéo de démo (.mp4 ou .webm).
   * - Fichier local du repo    : "/videos/plateforme.mp4" (dossier public/videos/)
   * - Cloudinary (recommandé)  : "https://res.cloudinary.com/<cloud>/video/upload/v1/demo.mp4"
   * - YouTube direct (mp4)     : "https://www.youtube.com/watch?v=..." (voir note en bas)
   * - null                     : affiche le placeholder "Démo en préparation"
   */
  src: string | null;
  poster: string | null; // image d'aperçu (optionnel) — URL distante ou /images/...
  duration: string | null; // ex : "1:42"
  generated?: boolean; // true = aperçu conceptuel généré par IA (pas une capture du produit réel)
  accent: string; // emerald | cyan | indigo
};

/**
 * Vidéos de démo des projets.
 * Pour activer une démo, remplissez simplement `src` (et éventuellement `poster` / `duration`).
 * En attendant, `src: null` affiche un placeholder élégant "Démo en préparation".
 */
export const demoVideos: DemoVideo[] = [
  {
    id: "demo-plateforme",
    projectId: "plateforme",
    projectTitle: "Plateforme de prévision de la demande énergétique",
    kicker: "Dashboard temps réel : prévisions 7j/30j, KPIs, comparaison réel vs prédit.",
    src: "/videos/plateforme.mp4",
    poster: "/videos/plateforme.jpg",
    duration: "0:12",
    generated: true,
    accent: "emerald",
  },
  {
    id: "demo-eduassistant",
    projectId: "eduassistant",
    projectTitle: "EduAssistant — Chatbot éducatif intelligent",
    kicker: "Conversation avec Gemini, génération de quiz et corrections automatiques.",
    src: "/videos/eduassistant.mp4",
    poster: "/videos/eduassistant.jpg",
    duration: "0:12",
    generated: true,
    accent: "cyan",
  },
  {
    id: "demo-ml-lab",
    projectId: "ml-lab",
    projectTitle: "Machine Learning & Data Science Lab",
    kicker: "EDA, feature engineering, modélisation et évaluation des modèles.",
    src: "/videos/mllab.mp4",
    poster: "/videos/mllab.jpg",
    duration: "0:12",
    generated: true,
    accent: "indigo",
  },
];

export type Capability = {
  id: string;
  title: string;
  kicker: string;
  description: string;
  items: string[];
};

export const capabilities: Capability[] = [
  {
    id: "connaissance",
    title: "Connaissance & évaluation des modèles",
    kicker: "Cadrage",
    description: "Capacité à analyser un besoin et à identifier l'approche IA adaptée.",
    items: [
      "Machine Learning classique",
      "Deep Learning",
      "Modèles de séries temporelles",
      "Modèles génératifs",
      "Modèles de langage",
      "API d'IA commerciales",
      "Modèles open source",
    ],
  },
  {
    id: "acquisition",
    title: "Acquisition",
    kicker: "Données",
    description: "Expérience dans l'intégration de différentes sources de données.",
    items: [
      "APIs REST",
      "APIs météorologiques",
      "Bases de données",
      "Fichiers structurés",
      "Données historiques",
      "Pipelines automatisés",
    ],
  },
  {
    id: "entrainement",
    title: "Entraînement",
    kicker: "Modélisation",
    description: "Du dataset préparé au modèle validé et comparé.",
    items: [
      "Préparation des données",
      "Sélection des variables",
      "Entraînement",
      "Validation",
      "Évaluation",
      "Comparaison des performances",
      "Automatisation du réentraînement",
    ],
  },
  {
    id: "integration",
    title: "Intégration",
    kicker: "Produit",
    description: "Capacité à intégrer des modèles IA dans des applications réelles.",
    items: [
      "API REST",
      "Flask",
      "Python",
      "Applications Web",
      "Bases de données",
      "Architectures backend",
      "Services automatisés",
    ],
  },
  {
    id: "deploiement",
    title: "Déploiement",
    kicker: "Production",
    description: "Transformation d'un modèle en service exploitable et supervisé.",
    items: [
      "Flask",
      "API REST",
      "Docker",
      "Docker Compose",
      "Linux",
      "Git",
      "Architectures Web",
      "Pratiques DevOps",
    ],
  },
];

export type Experience = {
  role: string;
  org: string;
  place: string;
  period: string;
  current?: boolean;
  bullets: string[];
  tags: string[];
};

export const experiences: Experience[] = [
  {
    role: "Consultant Cloud / DevOps & Infrastructures",
    org: "Direction Générale des Transports Terrestres",
    place: "Brazzaville",
    period: "2026",
    current: true,
    bullets: [
      "Participation à l'administration et à l'évolution des infrastructures informatiques.",
      "Mise en œuvre de pratiques de conteneurisation et de déploiement avec Docker.",
      "Participation aux activités d'administration des environnements Linux et réseaux.",
      "Contribution aux opérations de diagnostic, de supervision et de sécurisation des infrastructures.",
      "Intervention sur des environnements Cisco, MikroTik et Fortinet.",
      "Participation à des travaux d'audit et d'optimisation de l'infrastructure informatique.",
    ],
    tags: ["Docker", "Linux", "Cisco", "MikroTik", "Fortinet", "Supervision"],
  },
  {
    role: "Développeur Full-Stack",
    org: "CEIPI",
    place: "Brazzaville",
    period: "Octobre 2024 – Avril 2026",
    bullets: [
      "Conception et développement d'applications Web avec Laravel, Next.js, React, TypeScript et PostgreSQL/MySQL.",
      "Développement et intégration d'API REST.",
      "Conception de bases de données et implémentation de la logique métier.",
      "Développement de solutions Web orientées performance et évolutivité.",
      "Utilisation de Docker et Docker Compose pour la conteneurisation des environnements.",
      "Participation à l'ensemble du cycle de développement : analyse, conception, développement, tests, déploiement et maintenance.",
      "Intégration de services externes et de fonctionnalités basées sur l'intelligence artificielle.",
    ],
    tags: ["Laravel", "Next.js", "React", "TypeScript", "PostgreSQL", "Docker Compose"],
  },
  {
    role: "Formateur & Encadreur en Informatique",
    org: "ESTIM",
    place: "Brazzaville",
    period: "2024 – Aujourd'hui",
    current: true,
    bullets: [
      "Formation et accompagnement d'étudiants dans les domaines de l'informatique.",
      "Enseignement des réseaux, systèmes, cybersécurité, développement Web, Data Mining et intelligence artificielle.",
      "Accompagnement de projets pratiques en Python, Machine Learning et développement logiciel.",
      "Conception d'exercices et de travaux pratiques sur les technologies modernes.",
      "Vulgarisation des concepts d'intelligence artificielle et de science des données.",
    ],
    tags: ["Python", "Machine Learning", "Data Mining", "Cybersécurité", "Réseaux"],
  },
];

export const certifications = [
  { name: "Cisco CCNP", issuer: "Cisco", family: "network" },
  { name: "Cisco CyberOps Associate", issuer: "Cisco", family: "security" },
  { name: "Cisco Ethical Hacking", issuer: "Cisco", family: "security" },
  { name: "Meta Full Stack Developer", issuer: "Meta", family: "dev" },
  { name: "Meta Data Analyst", issuer: "Meta", family: "data" },
  { name: "Machine Learning", issuer: "Stanford / Coursera", family: "ai" },
  { name: "DeepLearning.AI", issuer: "DeepLearning.AI", family: "ai" },
  { name: "Google IT Support", issuer: "Google", family: "dev" },
  { name: "Google Data Analysis", issuer: "Google", family: "data" },
  { name: "Google Machine Learning", issuer: "Google", family: "ai" },
  { name: "Cisco Networking Academy", issuer: "Cisco", family: "network" },
];

export const education = {
  degree: "Diplôme d'Ingénieur en Génie Numérique",
  option: "Option : Systèmes Numériques",
  school: "Université Inter-États Congo–Cameroun (UIECC)",
  place: "Sangmélima, Cameroun",
};

export const interests = [
  "Intelligence artificielle générative",
  "Large Language Models",
  "Machine Learning",
  "Deep Learning",
  "MLOps",
  "AI Engineering",
  "AI for Science",
  "Data Science",
  "Modèles prédictifs",
  "IA appliquée à l'énergie",
  "IA appliquée à l'éducation",
  "Déploiement de modèles IA",
  "Solutions IA pour l'Afrique",
];

export const languages = [
  { name: "Français", level: "Courant", pct: 100 },
  { name: "Anglais", level: "Niveau professionnel", pct: 75 },
];

export const pillars = [
  {
    n: "1",
    title: "IA / Machine Learning",
    text: "Conception, entraînement et évaluation de modèles.",
    icon: "brain",
  },
  {
    n: "2",
    title: "Développement logiciel",
    text: "Création d'API et d'applications capables d'exploiter les modèles IA.",
    icon: "code",
  },
  {
    n: "3",
    title: "Cloud / DevOps",
    text: "Conteneurisation, automatisation et déploiement des solutions.",
    icon: "cube",
  },
];

export const navLinks = [
  { id: "profil", label: "Profil" },
  { id: "competences", label: "Compétences" },
  { id: "projets", label: "Projets" },
  { id: "demos", label: "Démos" },
  { id: "capacites", label: "Capacités IA" },
  { id: "parcours", label: "Parcours" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
];
