/* ==========================================================================
   CONTENU DU PORTFOLIO  —  c'est LE fichier à modifier.
   Tout le site (et l'assistant IA) lit ce fichier : change un texte ici,
   enregistre, et la page est à jour. Pas besoin de toucher au HTML.

   • Images : mets le fichier dans  images/  puis écris son chemin, ex. "images/cri1.png".
   • Pour masquer un projet ou une activité : ajoute  hidden: true,
   • Attention aux virgules entre les blocs { ... }, et aux guillemets "..."
     (à l'intérieur d'un texte, utilise les guillemets « comme ça »).
   ========================================================================== */

const SITE = {
  /* ───────────── Identité et contact ───────────── */
  profile: {
    name: "Soukayna Betahi",
    initials: "SB",
    role: "Étudiante ingénieure en IA",
    school: "ENIAD · Université Mohammed Premier",
    location: "Oujda, Maroc",
    email: "soukaynabetahi12@gmail.com",
    phone: "+212 620 290 584",
    linkedin: "https://www.linkedin.com/in/soukayna-betahi-53400135a",
    github: "https://github.com/BetahiSoukayna",
    cv: "cv.pdf",
    photo: "images/soukayna&.jpeg",          // ← change ta photo ici
    favicon: "images/logo.jpg",
    availability: "Recherche un stage PFE de 6 mois · à partir de février 2027",
    headline: "Je conçois des **agents IA**, des **assistants conversationnels** et des systèmes de **traitement documentaire**.",   // **mot** = mot en couleur
    contactText: "Je recherche un stage PFE de 6 mois à partir de février 2027. Une question, une opportunité, un projet ? Écrivez-moi, je réponds avec plaisir.",
    intro: "Étudiante ingénieure en IA à l'ENIAD, je construis des solutions de bout en bout (données, modèles, API, interface) avec des résultats que l'on peut mesurer.",
    about: [
      "Je suis étudiante en cycle ingénieur d'État en Intelligence Artificielle à l'ENIAD (2024 – 2027). Mon terrain de jeu : les agents autonomes, les assistants conversationnels, le RAG et le traitement automatique de documents.",
      "Ce qui me motive, c'est de passer de l'idée au produit qui fonctionne : j'ai automatisé la vérification de dossiers d'investissement au CRI, construit un assistant qui retrouve une information dans des documents complexes en moins de 5 secondes, et développé une application mobile qui marche même sans connexion.",
      "Je suis à l'aise sur tout le cycle de développement (backend Python et FastAPI, interfaces web et mobile, bases de données, déploiement) et je travaille volontiers à distance, en équipe, avec des méthodes agiles."
    ],
    highlights: [
      { value: 80, suffix: " %", label: "de gain de temps sur la vérification des dossiers (CRI)" },
      { value: 5, prefix: "< ", suffix: " s", label: "pour retrouver une information dans des documents complexes" },
      { value: 90, prefix: "> ", suffix: " %", label: "de précision de validation (modèle prédictif)" },
      { value: 30, suffix: "", label: "procédures CRUI et 40 types de documents couverts" }
    ]
  },

  /* ───────────── Mini chat IA ───────────── */
  chat: {
    title: "Assistant de Soukayna",
    subtitle: "Posez vos questions sur mon parcours",
    greeting: "Bonjour 👋 Je suis l'assistant IA de Soukayna. Posez-moi vos questions sur son parcours, ses projets ou ses compétences.",
    suggestions: [
      "Quels sont tes projets ?",
      "Parle-moi de ton stage au CRI",
      "Quelles sont tes compétences ?",
      "Tu cherches quoi comme stage ?"
    ]
  },

  /* ───────────── Ce que je fais ───────────── */
  focus: [
    { icon: "agent", title: "Agents et assistants IA", text: "Orchestration multi-agents avec LangGraph, RAG sur ChromaDB, intégration de LLM (Groq, OpenAI, Gemini, Claude) et outils MCP." },
    { icon: "doc",   title: "Document AI",             text: "OCR, extraction, classification de documents par règles et Vision-Language Models, avec des rapports exploitables par les équipes métier." },
    { icon: "app",   title: "Applications intelligentes", text: "APIs FastAPI, interfaces React et Next.js, applications mobiles Flutter offline-first, bases PostgreSQL et Supabase." }
  ],

  /* ───────────── Parcours ───────────── */
  experience: [
    {
      period: "Juil. – Sept. 2026",
      title: "Stagiaire Ingénieure en IA · Document AI",
      org: "Centre Régional d'Investissement (CRI)",
      summary: "Moteur de vérification de la complétude des dossiers d'investissement.",
      bullets: [
        "Conçu le moteur de vérification couvrant 30 procédures de la CRUI et 40 types de documents.",
        "Construit le pipeline Python de bout en bout : extraction de texte PDF, OCR avec repli pour le manuscrit, classification par règles, génération du rapport.",
        "Ajouté un Vision-Language Model en dernier recours pour les documents que les règles ne savent pas classer."
      ],
      project: "cri-document-ai"
    },
    {
      period: "Mars – Mai 2026",
      title: "AI Productivity Assistant · Projet de fin d'année",
      org: "ENIAD",
      summary: "Assistant IA pour Google Workspace, projet de groupe.",
      bullets: [
        "Pris en charge le pipeline RAG (recherche sémantique sur ChromaDB) et l'orchestration LangGraph.",
        "Temps de réponse inférieur à 5 s sur la recherche de documents complexes."
      ],
      project: "ai-productivity-assistant"
    },
    {
      period: "Avr. – Juin 2024",
      title: "Développeuse logiciel",
      org: "Sup MTI, Oujda",
      summary: "Plateforme web de gestion et de suivi des projets académiques.",
      bullets: [
        "Conçu et développé la plateforme (PHP, JavaScript) pour centraliser les informations et améliorer le suivi.",
        "Structuré le code, débogué et validé les fonctionnalités ; mené des tests utilisateurs et ajusté l'ergonomie."
      ]
    },
    {
      period: "Juil. – Août 2023",
      title: "Stagiaire développeuse logiciel",
      org: "AI-Willaya d'Oujda-Angad",
      summary: "Plateforme de gestion des calendriers de rendez-vous en ligne.",
      bullets: [
        "Conçu une plateforme de gestion et d'optimisation des rendez-vous en ligne.",
        "Maintenance corrective, résolution de problèmes et optimisation des requêtes de base de données."
      ]
    }
  ],

  education: [
    { period: "2024 – 2027", title: "Cycle ingénieur d'État en Intelligence Artificielle", org: "ENIAD, Université Mohammed Premier" },
    { period: "2022 – 2024", title: "DUT en Informatique de Gestion", org: "EST Oujda" },
    { period: "2021 – 2022", title: "Baccalauréat Sciences Physiques", org: "Lycée Moulay Ali-Chérif, Er-Rich" }
  ],

  /* ───────────── Projets (cliquables : fiche détaillée) ─────────────
     images : captures affichées dans la fiche (la 1re sert de couverture)
     imageFit : "cover" (recadrée), "contain" (entière) ou "phones" (écrans de téléphone côte à côte)
     how    : « Comment ça marche » — les étapes du fonctionnement
     stack  : technologies, avec à quoi elles servent                       */
  projects: [
    {
      id: "cri-document-ai",
      title: "Vérification de complétude des dossiers d'investissement",
      kind: "Document AI · CRI",
      period: "Juil. – Sept. 2026",
      status: "Stage",
      color: "#38bdf8",
      summary: "Un moteur qui lit les dossiers déposés au CRI, reconnaît chaque pièce et indique immédiatement ce qui manque.",
      images: ["images/cri3.png", "images/cri2.png", "images/cri1.png"],
      imageFit: "contain",
      github: "",
      video: "",
      demo: "",
      tags: ["Python", "OCR", "Document AI", "VLM", "Regex"],
      context: "Au Centre Régional d'Investissement, les agents vérifient à la main que chaque dossier contient toutes les pièces exigées par la procédure de la CRUI (Commission Régionale Unifiée d'Investissement). Le travail est long et sujet à l'erreur : 30 procédures différentes, 40 types de documents, des scans de qualité variable et parfois des pièces manuscrites. L'objectif du stage était d'automatiser cette vérification de bout en bout.",
      how: [
        { title: "Extraction du texte", text: "Chaque PDF est lu par extraction de texte native. Quand il s'agit d'un scan, un OCR (Tesseract, retenu après un benchmark avec EasyOCR) prend le relais, avec un chemin de repli pour les documents manuscrits." },
        { title: "Classification par règles", text: "Chaque document est rattaché à l'un des 40 types canoniques grâce à des mots-clés forts et faibles, des synonymes et des expressions régulières. Les règles sont explicables : on sait toujours pourquoi un document a été reconnu." },
        { title: "Vision-Language Model en dernier recours", text: "Si les règles ne tranchent pas, un modèle vision-langage (via OpenRouter, avec délais allongés et nouvelles tentatives progressives) examine l'image du document." },
        { title: "Moteur de complétude", text: "Les types détectés sont comparés à la liste des pièces exigées par la procédure choisie. Chaque pièce est marquée confirmée, manquante, optionnelle ou ambiguë." },
        { title: "Validation de conformité", text: "Un module de 6 validations (plus de 15 règles) vérifie la cohérence : certificats de moins de 3 mois, propriétaires (noms, RC, ICE, IF), titres fonciers, superficies (±10 %), coordonnées (DMS ou décimal, distance de Haversine) et signatures. Il calcule un score de 0 à 100 avec les anomalies et des suggestions." },
        { title: "Rapport de complétude", text: "Le résultat est un rapport lisible : pièces présentes, manquantes, anomalies, et fichiers à vérifier manuellement." }
      ],
      stack: [
        { name: "Python", why: "pipeline complet et moteur de règles" },
        { name: "Tesseract / EasyOCR", why: "reconnaissance de texte sur les scans" },
        { name: "Regex et règles", why: "classification explicable des documents" },
        { name: "Vision-Language Model", why: "cas difficiles que les règles ne reconnaissent pas" }
      ],
      results: [
        "≈ 80 % de gain de temps sur la vérification des dossiers",
        "≈ 92 % de précision de classification des documents",
        "30 procédures CRUI et 40 types de documents couverts",
        "Score de conformité de 0 à 100 avec anomalies détaillées"
      ],
      role: "J'ai conçu le moteur et le pipeline de bout en bout, ajouté le Vision-Language Model, développé le module de validation de conformité et dessiné la maquette haute-fidélité du back-office (5 écrans, prête pour l'arabe en lecture de droite à gauche). Travail réalisé en binôme sur environ 8 semaines."
    },
    {
      id: "ai-productivity-assistant",
      title: "AI Productivity Assistant",
      kind: "Assistant IA · Google Workspace",
      period: "Mars – Mai 2026",
      status: "Projet de fin d'année · en groupe",
      color: "#a78bfa",
      summary: "Un assistant conversationnel (interface « Flex ») qui lit, résume et organise vos e-mails, documents, tâches et événements.",
      images: ["images/ai_productivity.png", "images/assistant1.png", "images/assisstant2.png", "images/assisstant3.png", "images/assisstant4.png", "images/assisstant5.png"],
      imageFit: "contain",
      github: "https://github.com/OUALIDENIAD20/project-pfa-ia-productivity-google-workspace",
      video: "",                           // ← colle ici ton lien YouTube quand ta démo est prête
      demo: "",
      tags: ["Python", "RAG", "LangGraph", "FastAPI", "ChromaDB", "React"],
      context: "Dans le cadre du PFA de l'ENIAD, notre groupe a construit un assistant qui rassemble Gmail, Drive, Calendar et Tasks derrière une seule conversation. L'enjeu : retrouver une information dans des documents complexes en quelques secondes et automatiser les tâches répétitives du quotidien.",
      how: [
        { title: "Une conversation, plusieurs services", text: "L'utilisateur écrit en langage naturel dans l'interface React. La demande est envoyée à l'API FastAPI." },
        { title: "Orchestration avec LangGraph", text: "Un graphe LangGraph décide quoi faire : répondre directement, utiliser un outil Gmail, Calendar ou Tasks, ou lancer une recherche dans les documents." },
        { title: "RAG sur les documents", text: "Les documents sont découpés, transformés en embeddings et indexés dans ChromaDB (base locale, après une migration depuis Chroma Cloud). La recherche sémantique retrouve les passages utiles." },
        { title: "Génération de la réponse", text: "Les passages retrouvés et le contexte de la conversation sont transmis à un LLM (Llama 3.1 via l'API Groq) qui rédige une réponse appuyée sur les sources." },
        { title: "Rapidité", text: "Le pipeline est optimisé pour répondre en moins de 5 secondes sur la recherche de documents complexes." }
      ],
      stack: [
        { name: "Python", why: "logique métier et pipelines" },
        { name: "LangGraph", why: "orchestration des agents et des outils" },
        { name: "ChromaDB", why: "base vectorielle pour la recherche sémantique" },
        { name: "Groq (Llama 3.1)", why: "génération rapide des réponses" },
        { name: "FastAPI", why: "API entre l'interface et les agents" },
        { name: "React / Vite", why: "interface de conversation" }
      ],
      results: [
        "Réponses en moins de 5 secondes sur la recherche de documents",
        "4 services Google Workspace connectés : Gmail, Drive, Calendar, Tasks"
      ],
      role: "Projet de groupe. J'ai pris en charge le pipeline RAG (ChromaDB), l'orchestration LangGraph et la migration vers une base locale, ainsi que la rédaction du chapitre 3 du rapport et la préparation de la soutenance."
    },
    {
      id: "micromissions",
      title: "MicroMissions",
      kind: "Plateforme IA · Étudiants et PME",
      period: "",                          // ← à compléter
      status: "Projet en groupe",
      color: "#fb923c",
      summary: "Une plateforme de micro-missions rémunérées entre étudiants et PME marocaines, avec un assistant IA qui rédige les missions et recommande les bonnes à chaque étudiant.",
      images: ["images/micromissions1.png", "images/micromissions1_.png", "images/micromissions3.png", "images/micromissions4.png", "images/micromissions5.png", "images/micromissions6.png"],                          // ← captures dans images/, ex. "images/micromissions1.png"
      imageFit: "contain",
      github: "",
      video: "",
      demo: "",
      tags: ["Next.js", "TypeScript", "Supabase", "Gemini", "Remotion", "Zod"],
      context: "Les PME marocaines ont souvent des besoins ponctuels (logo, site, traduction, analyse de données) et les étudiants cherchent des missions pour gagner en expérience. MicroMissions les met en relation : la PME décrit son besoin librement, en français, en arabe ou en darija, et l'étudiant reçoit un fil de missions classées par pertinence.",
      how: [
        { title: "Du besoin à la fiche de mission", text: "La PME écrit son besoin comme elle le souhaite. L'assistant l'anonymise (loi 09-08), puis le transforme en fiche structurée : livrables, compétences, durée. La sortie est imposée par un schéma Zod, avec Mistral en secours si Gemini échoue. Le prix vient toujours de la grille interne, jamais du modèle." },
        { title: "Recommandation « Missions pour vous »", text: "Chaque mission reçoit un score pour chaque étudiant : 50 % compétences, 20 % niveau, 15 % score de l'étudiant, 15 % disponibilité. Le fil est classé par ce score et explique pourquoi la mission correspond au profil." },
        { title: "Reel de mission", text: "À chaque publication, l'IA écrit le script d'un Reel de 15 secondes (accroche, points clés, appel à postuler). Le visuel est généré avec Remotion, et l'étudiant peut postuler sans quitter le Reel." },
        { title: "Un parcours complet autour", text: "Candidature, acceptation avec dépôt simulé, livraison, validation, évaluation et score, avec un administrateur qui vérifie les comptes et tranche les litiges." }
      ],
      stack: [
        { name: "Next.js / React / TypeScript", why: "interface et actions serveur" },
        { name: "Gemini + Mistral (Vercel AI SDK)", why: "génération des fiches de mission et des scripts de Reel" },
        { name: "Zod", why: "validation stricte de la sortie du modèle" },
        { name: "Remotion", why: "génération programmatique des Reels en React" },
        { name: "Supabase", why: "base PostgreSQL, authentification, sécurité par RLS" }
      ],
      results: [
        "Parcours complet de la mission : besoin, publication, candidature, livraison, évaluation",
        "Fiches générées à partir de textes en français, arabe ou darija",
        "Recommandation expliquée et prix toujours issu de la grille interne"
      ],
      role: "Projet de groupe. J'ai conçu l'assistant IA : génération des fiches de mission pour les PME, moteur de recommandation des missions aux étudiants, et génération du contenu visuel (Reels avec Remotion)."
    },

    {
      id: "clinical-multi-agent",
      title: "Système multi-agents clinique",
      kind: "Multi-agents · Santé",
      period: "",
      status: "Projet académique",
      color: "#34d399",
      summary: "Des agents IA qui interrogent le patient, préparent une synthèse clinique, puis attendent la validation d'un médecin.",
      images: ["images/ClinicaFlow.png"],
      github: "",
      video: "",
      demo: "",
      tags: ["Python", "LangGraph", "MCP", "FastAPI", "Streamlit", "PostgreSQL"],
      context: "Un système d'orientation clinique où l'IA assiste le médecin sans jamais décider à sa place. L'architecture met en scène plusieurs agents autonomes qui communiquent entre eux, avec une validation humaine obligatoire avant tout rapport final.",
      how: [
        { title: "Agent diagnostique", text: "Un premier agent mène l'échange avec le patient en lui posant 5 questions ciblées." },
        { title: "Synthèse clinique préliminaire", text: "Les réponses sont structurées en une synthèse préliminaire destinée au médecin." },
        { title: "Validation humaine (Human-in-the-Loop)", text: "Le workflow se met en pause : le médecin valide ou corrige de façon asynchrone. Rien n'est finalisé sans lui." },
        { title: "Rapport final structuré", text: "Une fois la validation reçue, un rapport clinique structuré est généré." },
        { title: "Outils MCP", text: "L'orchestration s'appuie sur 6 outils exposés via le Model Context Protocol, appelés par les agents selon les besoins." }
      ],
      stack: [
        { name: "LangGraph", why: "workflow supervisé et pauses de validation" },
        { name: "MCP", why: "6 outils standardisés pour les agents" },
        { name: "FastAPI", why: "API du système" },
        { name: "Streamlit", why: "interface de démonstration" },
        { name: "PostgreSQL", why: "persistance des échanges et des rapports" }
      ],
      results: [
        "6 outils MCP orchestrés par les agents",
        "Validation médicale asynchrone intégrée au workflow"
      ],
      role: "Conception de l'architecture multi-agents et de l'orchestration du workflow."
    },
    {
      id: "no9taty",
      title: "No9taty",
      kind: "Application mobile · Flutter",
      period: "",
      status: "Projet académique",
      color: "#22d3ee",
      summary: "Une application de gestion académique qui fonctionne sans connexion et se synchronise dès que le réseau revient.",
      images: ["images/noktaty1.jpeg", "images/noktaty2.jpeg", "images/noktaty3.jpeg", "images/noktaty4.jpeg", "images/noktaty5.jpeg", "images/noktaty6.jpeg", "images/noktaty7.jpeg", "images/noktaty8.jpeg", "images/noktaty9.jpeg"],
      imageFit: "phones",
      github: "",                          // ← colle le lien si le dépôt est public
      video: "",
      demo: "",
      tags: ["Flutter", "Dart", "Supabase", "SQLite"],
      context: "Les étudiants consultent leurs notes partout, y compris sans réseau. No9taty est un portefeuille académique pensé « offline-first » : l'application reste utilisable hors ligne et ne perd aucune donnée.",
      how: [
        { title: "Stockage local d'abord", text: "Les données sont écrites dans une base SQLite sur le téléphone : l'interface lit toujours en local, donc elle répond instantanément, avec ou sans réseau." },
        { title: "Synchronisation", text: "Dès que la connexion revient, les changements sont synchronisés avec Supabase, qui gère aussi l'authentification et la base distante." },
        { title: "Gestion des profils et des modules", text: "Des formulaires permettent d'ajouter des professeurs, des étudiants (code Massar, filière, niveau, groupe) et des modules (coefficient, filière, semestre, professeur responsable)." },
        { title: "Notes et moyennes", text: "L'application enregistre les notes par module et calcule automatiquement les moyennes." },
        { title: "Relevé de notes en PDF", text: "Un relevé de notes annuel peut être généré et exporté en PDF, prêt à être imprimé ou partagé." },
        { title: "Gestion d'état", text: "Une gestion d'état dédiée garde l'interface cohérente entre les écrans pendant les mises à jour et les synchronisations." }
      ],
      stack: [
        { name: "Flutter / Dart", why: "application mobile multiplateforme" },
        { name: "SQLite", why: "stockage local hors ligne" },
        { name: "Supabase", why: "authentification et base de données distante" }
      ],
      results: [
        "Zéro perte de données hors ligne",
        "Calcul automatique des moyennes",
        "Relevé de notes annuel exportable en PDF",
        "Synchronisation automatique au retour du réseau"
      ],
      role: "Conception et développement de l'application : architecture offline-first, synchronisation, authentification et interface."
    },
    {
      id: "hypertension-ml",
      title: "Détection précoce de l'hypertension",
      kind: "Machine learning · Santé",
      period: "Fév. – Avr. 2024",
      status: "Projet de fin d'études du DUT",
      color: "#f472b6",
      summary: "Un modèle de machine learning qui détecte précocement l'hypertension à partir de données de santé, avec plus de 90 % de précision.",
      images: [],
      github: "",                          // ← colle le lien si le dépôt est public
      video: "",
      demo: "",
      tags: ["Python", "Scikit-learn", "Pandas", "NumPy", "Streamlit"],
      context: "Projet de fin d'études du DUT : analyser des données de santé multivariées pour repérer tôt les profils à risque d'hypertension, avec un modèle assez léger pour être intégré dans une API.",
      how: [
        { title: "Préparation des données", text: "Prétraitement des données de santé avec Pandas et NumPy pour les rendre exploitables par les algorithmes." },
        { title: "Feature engineering", text: "Construction et sélection des variables les plus informatives pour la prédiction." },
        { title: "Sélection du modèle", text: "Comparaison de plusieurs modèles avec Scikit-learn, évalués par validation." },
        { title: "Évaluation", text: "Le modèle retenu dépasse 90 % de précision de validation." },
        { title: "Export et démonstration", text: "Le modèle est exporté sous une forme légère, prête pour une intégration via API, et présenté dans une démonstration Streamlit." }
      ],
      stack: [
        { name: "Python", why: "pipeline d'analyse" },
        { name: "Pandas / NumPy", why: "préparation et manipulation des données" },
        { name: "Scikit-learn", why: "entraînement et évaluation des modèles" },
        { name: "Streamlit", why: "démonstration interactive" }
      ],
      results: [
        "Précision de validation supérieure à 90 %",
        "Modèle léger, prêt à être intégré via une API"
      ],
      role: "Réalisation complète du pipeline : données, modélisation, évaluation et export du modèle."
    },
    
  ],

  /* ───────────── Autres travaux (petites cartes) ───────────── */
  otherWorks: [
    { title: "Systèmes multi-agents avec JADE", text: "Messagerie FIPA-ACL, enregistrement au DF et comportements d'agents ; même logique reprise ensuite avec LangGraph." },
    { title: "Deep Learning avec PyTorch", text: "Classification binaire par CNN et MobileNetV2 construit depuis zéro, sur le dataset PlantVillage." },
    { title: "Reinforcement Learning", text: "Algorithme Dyna-Q et storyboard interactif de Deep RL (DQN, Policy Gradient, Actor-Critic/PPO) avec audio." },
    { title: "Business Intelligence et ETL", text: "Chaînes ETL avec Talend et tableaux de bord avec Power BI." },
    { title: "Marketplace offline-first", text: "Fonctionnalité Flutter pour une application étudiante de l'ENIAD : Supabase, cache local des images, plusieurs images par annonce, synchronisation en arrière-plan." }
  ],

  /* ───────────── Activités (cliquables : fiche détaillée) ─────────────
     type : "hackathon" | "event" | "orientation" | "formation"            */
  activities: [
    {
      id: "forum-eniad-2",
      type: "event",
      title: "Forum Entreprises ENIAD · 2ᵉ édition",
      role: "Co-organisatrice",
      organizer: "ENIAD · AEI",
      date: "2ᵉ édition",
      location: "ENIAD, Berkane",
      images: ["images/events/forum-eniad-2.jpeg"],
      imagePos: "center 62%",              // cadrage de l'image (haut / centre / bas)
      summary: "Co-organisation du forum qui met en relation les étudiants de l'ENIAD et des entreprises partenaires.",
      details: [
        "Après avoir participé à la première édition côté communication, j'ai rejoint l'équipe de co-organisation de la deuxième édition, avec un programme étalé sur trois jours.",
        "Le forum rassemble des entreprises du numérique et de la finance qui rencontrent les étudiants ingénieurs pour des stages et des opportunités."
      ],
      highlights: [
        "Co-organisation d'un événement sur trois jours",
        "Coordination avec l'association des étudiants ingénieurs (AEI)",
        "Contact avec des entreprises partenaires"
      ],
      skills: ["Organisation", "Communication", "Travail d'équipe", "Relations entreprises"]
    },
    {
      id: "forum-eniad-1",
      type: "event",
      title: "Forum Entreprises ENIAD · 1ʳᵉ édition",
      role: "Équipe Communication",
      organizer: "ENIAD",
      date: "Oct. 2025",
      location: "ENIAD",
      images: ["images/events/forum1.png"],
      summary: "Contact et accompagnement des entreprises pour la première version du forum d'entreprises de l'ENIAD.",
      details: [
        "Membre de l'équipe Communication, j'ai pris part à la prise de contact avec les entreprises invitées et à la communication autour de l'événement."
      ],
      highlights: ["Prise de contact avec les entreprises", "Communication autour du forum"],
      skills: ["Communication", "Relations entreprises"]
    },
    {
      id: "miathon-3",
      type: "hackathon",
      title: "MIATHON · 3ᵉ édition",
      role: "Développeuse IA/ML",
      organizer: "UMP · CDG Capital · AFRIQ'AI",
      date: "Mars 2026",
      location: "Campus du Savoir, Oujda",
      duration: "72 h",
      images: ["images/events/miathon2.jpeg", "images/events/miathon3.jpeg", "images/events/miathon1.jpeg"],
      summary: "72 heures pour imaginer Strategeo, une plateforme de veille stratégique et géopolitique au service des investisseurs.",
      details: [
        "Pendant 72 heures, mon équipe a développé Strategeo, une plateforme intelligente de veille stratégique et géopolitique destinée à guider et à sécuriser les investissements des entreprises.",
        "J'étais en charge de la partie IA/ML : analyse de texte (NLP) et traitement des informations en Python. Le projet est resté au stade de prototype à la fin du hackathon."
      ],
      highlights: ["Hackathon de 72 h", "Plateforme de veille géopolitique", "Prototype livré"],
      skills: ["Python", "NLP", "IA", "Travail sous contrainte de temps"]
    },
    
    {
      id: "ai-hackathon-2022",
      type: "hackathon",
      title: "AI Hackathon",
      role: "Participante",
      organizer: "",
      date: "Mai 2022",
      location: "",
      duration: "24 h",
      images: [],
      summary: "Conception en 24 h d'une plateforme médicale intelligente, assistant social et psychiatrique virtuel.",
      details: [
        "Hackathon de 24 heures : conception d'une plateforme médicale intelligente servant d'assistant social et psychiatrique virtuel.",
        "Livrable : l'idée du projet et un MVP."
      ],
      highlights: ["Idée et MVP en 24 h"],
      skills: ["Python", "IA", "Idéation"]
    },
    {
      id: "rise-her",
      type: "event",
      title: "Rise Her",
      role: "Organisatrice · membre active",
      organizer: "Nurl AI Club",
      date: "Avril 2026",
      location: "ENIAD",
      images: ["images/events/riseher1.png"],
      summary: "Événement pour la Journée internationale de la femme, centré sur la place des femmes dans la tech.",
      details: [
        "Organisation d'un événement célébrant la Journée internationale de la femme et mettant en avant la place des femmes dans la technologie.",
        "J'ai participé à la programmation de la journée, au contact des intervenantes et à la communication sur les réseaux sociaux."
      ],
      highlights: ["Programmation de l'événement", "Contact des intervenantes", "Communication sur les réseaux sociaux"],
      skills: ["Organisation", "Communication", "Leadership"]
    },
    {
      id: "orientation-berkane",
      type: "orientation",
      title: "Journée d'orientation universitaire",
      role: "Ambassadrice de l'ENIAD",
      organizer: "ENIAD",
      date: "2026",
      location: "Dar Attakafa, Berkane",
      images: ["images/events/orientation.png"],
      summary: "Animation du stand de l'ENIAD et conseils d'orientation aux lycéens.",
      details: [
        "Représentante de l'école, j'ai animé un stand de présentation de l'ENIAD et conseillé les élèves sur les filières et les parcours en IA."
      ],
      highlights: ["Présentation de l'école", "Conseil aux futurs étudiants"],
      skills: ["Communication", "Pédagogie", "Représentation"]
    },
    {
      id: "forum-international-etudiant",
      type: "orientation",
      title: "Forum International de l'Étudiant",
      role: "Ambassadrice · représentante",
      organizer: "ENIAD",
      date: "2025",
      location: "Oujda",
      images: ["images/events/orient1.png", "images/events/orient2.png"],
      summary: "Présentation de l'ENIAD et orientation des futurs étudiants.",
      details: [
        "Représentation de l'ENIAD lors du forum : présentation de l'école, de ses formations en IA et échanges avec les futurs étudiants."
      ],
      highlights: ["Présentation de l'école", "Orientation des futurs étudiants"],
      skills: ["Communication", "Représentation"]
    },
    // {
    //   id: "formation-cybersecurite",
    //   type: "formation",
    //   title: "Formation en cybersécurité",
    //   role: "Participante",
    //   organizer: "Club Sekora · ENIAD",
    //   date: "2025",
    //   location: "ENIAD",
    //   images: [],
    //   summary: "Cycle de formation pratique en cybersécurité, sur 4 séances.",
    //   details: ["Cycle pratique de quatre séances organisé par le Club Sekora de l'ENIAD."],
    //   highlights: ["4 séances pratiques"],
    //   skills: ["Cybersécurité"]
    // },
    // {
    //   id: "formation-ml",
    //   type: "formation",
    //   title: "Formation en Machine Learning",
    //   role: "Participante",
    //   organizer: "Nurl AI Club · ENIAD",
    //   date: "2025",
    //   location: "ENIAD",
    //   images: [],
    //   summary: "Formation sur les concepts fondamentaux et pratiques du Machine Learning.",
    //   details: ["Formation proposée par le Nurl AI Club de l'ENIAD, centrée sur les bases théoriques et la pratique du Machine Learning."],
    //   highlights: ["Concepts fondamentaux", "Mise en pratique"],
    //   skills: ["Machine Learning"]
    // },
    {
      id: "vie-associative",
      type: "event",
      title: "Vie associative à l'ENIAD",
      role: "Membre active",
      organizer: "Club IA (Nurl AI Club) · AEI",
      date: "2024 – aujourd'hui",
      location: "ENIAD",
      images: [],
      summary: "Membre du Club IA et de l'Association des étudiants ingénieurs.",
      details: ["Je m'implique dans la vie associative de l'école : Club IA (Nurl AI Club) et AEI, avec l'organisation d'événements, de formations et de forums."],
      highlights: ["Club IA · Nurl AI Club", "Association des étudiants ingénieurs (AEI)"],
      skills: ["Engagement", "Travail d'équipe"]
    }
  ],

  /* ───────────── Compétences ───────────── */
  skills: [
    { group: "Document AI", items: ["OCR (Tesseract, EasyOCR)", "Extraction de texte PDF", "Classification de documents", "Regex", "Vision-Language Models"] },
    { group: "LLM et IA générative", items: ["RAG", "LangGraph", "LangChain", "ChromaDB", "Embeddings", "Recherche sémantique (BM25)", "Prompt engineering", "MCP", "APIs LLM : OpenAI, Gemini, Claude, Groq"] },
    { group: "Machine Learning et NLP", items: ["Scikit-learn", "Keras", "TensorFlow", "PyTorch", "spaCy", "NLTK", "Feature engineering", "Évaluation de modèles"] },
    { group: "Programmation et données", items: ["Python (avancé)", "SQL", "Pandas", "NumPy", "PostgreSQL", "MySQL", "SQLite", "Supabase", "PHP"] },
    { group: "Backend et outils", items: ["FastAPI", "API REST", "Git / GitHub", "GitHub Actions", "Docker", "Linux", "Scrum / Kanban"] },
    { group: "Frontend et mobile", items: ["Flutter / Dart", "React", "Next.js", "HTML / CSS / JavaScript", "Streamlit"] },
    { group: "Sécurité de l'IA", items: ["Détection d'injection de prompt", "Sûreté des LLM", "Sensibilisation au RGPD"] }
  ],

  languages: [
    { name: "Français", level: "C1" },
    { name: "Anglais", level: "B2+" },
    { name: "Arabe", level: "Langue maternelle" }
  ],
  interests: "Applications web et mobiles intelligentes, UX/UI adaptative pour l'IA, veille sur l'IA générative, hackathons, projets open source."
};

/* Rend ce fichier lisible par le navigateur (site) ET par la fonction serveur du chat. Ne pas supprimer. */
if (typeof window !== "undefined") { window.SITE = SITE; }
if (typeof module !== "undefined" && module.exports) { module.exports = SITE; }
