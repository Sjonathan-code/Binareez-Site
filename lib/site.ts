export const navigation = [
  { label: "Accueil", href: "/" },
  { label: "Prestations", href: "/prestations" },
  { label: "Automation", href: "/automation" },
  { label: "Service", href: "/service" },
  { label: "Teeket", href: "/teeket" },
  { label: "Ressources", href: "/ressources" },
];

export const footerNavigation = [...navigation, { label: "Contact", href: "/contact" }];

export const legalNavigation = [
  { label: "Mentions légales", href: "/mentions-legales" },
  { label: "Politique de confidentialité", href: "/politique-confidentialite" },
];

export const siteIdentity = {
  brand: "BINAREEZ",
  contactEmail: "contact@binareez.fr",
  contactEmailIsProvisional: true,
  contactPhone: "0661904053",
  contactPhoneInternational: "33661904053",
  businessStatus: "À compléter avant publication publique",
  ownerName: "À compléter avant publication publique",
  address: "129 rue du Moulin, 60310 Évricourt",
  phone: "À compléter avant publication publique",
  publicationDirector: "À compléter avant publication publique",
  hostName: "À compléter avant publication publique",
  hostAddress: "À compléter avant publication publique",
};

export const offers = [
  {
    code: "01",
    eyebrow: "Gagner du temps",
    title: "BINAREEZ Automation",
    description:
      "Scripts, outils internes et diagnostics automatisés pour alléger les tâches répétitives.",
    href: "/automation",
  },
  {
    code: "02",
    eyebrow: "Résoudre avec méthode",
    title: "BINAREEZ Service",
    description:
      "Assistance, dépannage et conseil informatique pour retrouver un environnement fiable.",
    href: "/service",
  },
  {
    code: "03",
    eyebrow: "Préparer la suite",
    title: "Assistant IT — Teeket",
    description:
      "Un futur assistant conçu pour guider les diagnostics, les tickets et les rapports techniques.",
    href: "/teeket",
  },
];

export const benefits = [
  {
    index: "01",
    title: "Des réponses lisibles",
    description: "La technique est expliquée clairement pour vous aider à prendre les bonnes décisions.",
  },
  {
    index: "02",
    title: "Une approche concrète",
    description: "Les solutions proposées répondent à un besoin réel et mesurable sur le terrain.",
  },
  {
    index: "03",
    title: "Un regard évolutif",
    description: "Chaque intervention peut devenir une base plus solide pour les usages futurs.",
  },
  {
    index: "04",
    title: "Un accompagnement humain",
    description: "Les outils restent au service des personnes, de leur activité et de leur autonomie.",
  },
];

export const audiences = [
  {
    label: "Au quotidien",
    title: "Particuliers",
    description:
      "Pour remettre un ordinateur en état, mieux l’utiliser ou être conseillé avant une installation.",
  },
  {
    label: "Pour l’activité",
    title: "TPE, PME et indépendants",
    description:
      "Pour fiabiliser les postes de travail, gagner du temps et simplifier les petites opérations récurrentes.",
  },
  {
    label: "Sur le terrain",
    title: "Consultants et techniciens IT",
    description:
      "Pour explorer de nouveaux outils de diagnostic et partager les besoins concrets du support informatique.",
  },
];

export const automationServices = [
  {
    title: "Scripts PowerShell et Python",
    description: "Automatiser une série d’actions récurrentes avec des scripts maintenables et documentés.",
  },
  {
    title: "Rapports automatisés",
    description: "Collecter les informations utiles et produire une restitution claire pour faciliter le suivi.",
  },
  {
    title: "Diagnostics techniques",
    description: "Accélérer les premières vérifications et homogénéiser la collecte d’informations.",
  },
  {
    title: "Outils internes",
    description: "Créer de petits outils adaptés à une équipe, un processus ou un besoin métier précis.",
  },
];

export const automationServiceDetails = [
  {
    title: "Scripts PowerShell et Python",
    summary:
      "Créer des scripts adaptés à votre environnement pour réduire les manipulations manuelles et fiabiliser les opérations récurrentes.",
    examples: [
      "Installation ou configuration répétitive de postes",
      "Collecte d’informations techniques",
      "Contrôles de conformité simples",
    ],
  },
  {
    title: "Rapports automatisés",
    summary:
      "Transformer les données collectées en restitutions lisibles pour accélérer le suivi et faciliter les décisions.",
    examples: [
      "Inventaires matériels et logiciels",
      "Synthèses de diagnostic",
      "Exports structurés pour le suivi interne",
    ],
  },
  {
    title: "Diagnostics techniques",
    summary:
      "Standardiser les premières vérifications afin de gagner du temps et de mieux documenter les anomalies observées.",
    examples: [
      "État général d’un poste Windows",
      "Vérifications réseau de premier niveau",
      "Collecte homogène des journaux utiles",
    ],
  },
  {
    title: "Outils internes",
    summary:
      "Concevoir de petits outils ciblés lorsqu’un tableur ou une suite de commandes ne suffisent plus au quotidien.",
    examples: [
      "Interfaces simples pour une équipe",
      "Assistants de saisie ou de contrôle",
      "Utilitaires adaptés à un processus métier",
    ],
  },
];

export const supportServices = [
  {
    title: "Dépannage PC",
    description: "Identifier l’origine d’un dysfonctionnement et définir la réponse la plus adaptée.",
  },
  {
    title: "Optimisation Windows",
    description: "Vérifier l’environnement, réduire les lenteurs et retrouver un usage plus confortable.",
  },
  {
    title: "Installation",
    description: "Mettre en place un matériel ou un logiciel avec une configuration cohérente.",
  },
  {
    title: "Assistance et conseil",
    description: "Accompagner les particuliers et petites structures dans leurs décisions informatiques.",
  },
];

export const supportServiceDetails = [
  {
    title: "Dépannage PC",
    summary:
      "Identifier la cause probable d’un dysfonctionnement, expliquer les options possibles et remettre le poste en état lorsque l’intervention le permet.",
    examples: [
      "Démarrage, lenteurs ou erreurs récurrentes",
      "Logiciels instables ou mal configurés",
      "Périphériques et problèmes d’usage courant",
    ],
  },
  {
    title: "Optimisation Windows",
    summary:
      "Faire un état des lieux raisonnable du système et corriger les points qui dégradent réellement le confort d’utilisation.",
    examples: [
      "Nettoyage des logiciels inutiles",
      "Vérification des programmes au démarrage",
      "Conseils adaptés au matériel disponible",
    ],
  },
  {
    title: "Installation",
    summary:
      "Mettre en place un équipement ou un logiciel avec une configuration cohérente et des explications claires pour la suite.",
    examples: [
      "Préparation d’un nouveau poste",
      "Installation de logiciels et périphériques",
      "Configuration de base et prise en main",
    ],
  },
  {
    title: "Assistance et conseil",
    summary:
      "Aider à clarifier un besoin informatique avant une décision, un achat ou une évolution de l’environnement existant.",
    examples: [
      "Choix d’un ordinateur ou d’un équipement",
      "Organisation d’un petit environnement de travail",
      "Conseils pour particuliers et petites structures",
    ],
  },
];

export const teeketFeatures = [
  {
    title: "Préqualification des tickets",
    description: "Recueillir les bons éléments dès le début pour mieux orienter les demandes de niveau 1.",
  },
  {
    title: "Diagnostics guidés",
    description: "Proposer une progression logique dans les vérifications techniques courantes.",
  },
  {
    title: "Procédures structurées",
    description: "Aider les techniciens à suivre et enrichir des parcours de résolution réutilisables.",
  },
  {
    title: "Rapports exploitables",
    description: "Restituer les actions réalisées, les observations et les pistes de suite dans un format clair.",
  },
];
