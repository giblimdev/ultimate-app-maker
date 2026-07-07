// app/projet/stackData.ts
// Données techniques extraites du package.json
// Utilisé pour afficher la stack technique de l'application

export interface StackItem {
  name: string; // Nom de la dépendance
  category: string; // Catégorie (Framework, UI, Forms, Database, etc.)
  version: string; // Version (telle que définie dans package.json)
  description: string; // Courte description de l'outil
  fonctionnement: string; // Explication de son rôle ou utilisation dans l'app
}

export const stackItems: StackItem[] = [
  // ===== FRAMEWORK =====
  {
    name: "Next.js",
    category: "Framework",
    version: "16.2.6",
    description:
      "Framework React pour le rendu côté serveur et la génération de sites statiques.",
    fonctionnement:
      "Gère le routage, le SSR/SSG, les API routes et l'optimisation des performances.",
  },
  {
    name: "React",
    category: "Framework",
    version: "19.2.4",
    description:
      "Bibliothèque JavaScript pour construire des interfaces utilisateur.",
    fonctionnement:
      "Permet de créer des composants réutilisables avec un état et des props, et de gérer le cycle de vie.",
  },
  {
    name: "React DOM",
    category: "Framework",
    version: "19.2.4",
    description: "Point d'entrée pour le rendu de React dans le DOM.",
    fonctionnement:
      "Fournit les méthodes de rendu (render, hydrate) et gère les événements DOM.",
  },

  // ===== UI & STYLING =====
  {
    name: "shadcn/ui",
    category: "UI",
    version: "4.8.0",
    description:
      "Bibliothèque de composants d'interface réutilisables basée sur Radix UI et Tailwind CSS.",
    fonctionnement:
      "Fournit des composants prêts à l'emploi (boutons, formulaires, modales) que l'on peut personnaliser via Tailwind.",
  },
  {
    name: "Radix UI",
    category: "UI",
    version: "1.4.3",
    description:
      "Collection de composants d'interface accessibles et non stylisés.",
    fonctionnement:
      "Fournit des primitives d'interface (Dialog, Popover, Dropdown) accessibles, avec gestion du focus et de l'aria.",
  },
  {
    name: "Tailwind CSS",
    category: "UI",
    version: "4",
    description:
      "Framework CSS utilitaire pour un design rapide et personnalisable.",
    fonctionnement:
      "Utilisé pour styler les composants via des classes utilitaires directement dans le JSX, sans feuilles CSS séparées.",
  },
  {
    name: "Framer Motion",
    category: "UI",
    version: "12.40.0",
    description:
      "Bibliothèque d'animations pour React, basée sur la syntaxe déclarative.",
    fonctionnement:
      "Permet d'ajouter des animations (entrée/sortie, transition, gesture) via des composants motion et des hooks.",
  },
  {
    name: "Lucide React",
    category: "UI",
    version: "1.16.0",
    description: "Ensemble d'icônes SVG optimisées pour React.",
    fonctionnement:
      "Exporte des composants d'icônes que l'on peut intégrer dans l'interface avec des props de taille et de couleur.",
  },
  {
    name: "React Icons",
    category: "UI",
    version: "5.6.0",
    description:
      "Collection d'icônes populaires intégrées en composants React.",
    fonctionnement:
      "Permet d'importer des icônes depuis différentes librairies (FontAwesome, Material Design, etc.) en tant que composants.",
  },
  {
    name: "Sonner",
    category: "UI",
    version: "2.0.7",
    description:
      "Bibliothèque de notifications toast élégantes et personnalisables.",
    fonctionnement:
      "Affiche des notifications temporaires (succès, erreur, info) avec une API simple basée sur des hooks.",
  },
  {
    name: "Shiki",
    category: "UI",
    version: "4.1.0",
    description:
      "Coloration syntaxique de code avec support de nombreux langages.",
    fonctionnement:
      "Utilisé pour afficher du code avec une mise en couleur précise, en se basant sur des thèmes et des grammaires.",
  },
  {
    name: "Mermaid",
    category: "UI",
    version: "11.15.0",
    description:
      "Outil de génération de diagrammes et de visualisation à partir de texte.",
    fonctionnement:
      "Permet de créer des diagrammes (organigrammes, séquences, gantt) en écrivant du texte descriptif, puis de les render en SVG/PNG.",
  },
  {
    name: "class-variance-authority",
    category: "UI",
    version: "0.7.1",
    description:
      "Utilitaire pour gérer les variantes de classes CSS de manière typée.",
    fonctionnement:
      "Utilisé pour définir des variantes de styles (tailles, couleurs) dans des composants et générer les classes appropriées.",
  },
  {
    name: "clsx",
    category: "UI",
    version: "2.1.1",
    description:
      "Petit utilitaire pour construire des chaînes de classes conditionnelles.",
    fonctionnement:
      "Permet de concaténer des classes CSS de façon conditionnelle, en gérant les tableaux, objets et valeurs falsy.",
  },
  {
    name: "tailwind-merge",
    category: "UI",
    version: "3.6.0",
    description: "Fusionne les classes Tailwind en évitant les conflits.",
    fonctionnement:
      "Utilisé dans les composants pour fusionner des classes provenant de props avec les classes par défaut, en résolvant les conflits de manière intelligente.",
  },
  {
    name: "tw-animate-css",
    category: "UI",
    version: "1.4.0",
    description:
      "Intégration d'animations CSS prêtes à l'emploi pour Tailwind.",
    fonctionnement:
      "Ajoute des classes utilitaires pour les animations CSS (fade, slide, zoom) directement dans les classes Tailwind.",
  },
  {
    name: "@dnd-kit/core",
    category: "UI",
    version: "6.3.1",
    description:
      "Bibliothèque de glisser‑déposer pour React, avec une architecture modulaire.",
    fonctionnement:
      "Gère les interactions de drag & drop avec des capteurs (souris, tactile), des détecteurs de collision, et des composants de contexte.",
  },
  {
    name: "@dnd-kit/sortable",
    category: "UI",
    version: "10.0.0",
    description: "Extensions de @dnd-kit pour gérer les listes triables.",
    fonctionnement:
      "Ajoute des hooks et composants pour réorganiser des listes par glisser-déposer, avec animation et gestion des indices.",
  },
  {
    name: "@dnd-kit/utilities",
    category: "UI",
    version: "3.2.2",
    description:
      "Utilitaires pour @dnd-kit (détection de collision, coordonnées, etc.).",
    fonctionnement:
      "Fournit des fonctions helpers (distance, rect intersection, etc.) utilisées par les autres modules.",
  },

  // ===== FORMS =====
  {
    name: "React Hook Form",
    category: "Forms",
    version: "7.76.1",
    description:
      "Gestion performante des formulaires avec validation et performance optimisées.",
    fonctionnement:
      "Utilise des refs pour minimiser les re-rendus, gère les validations asynchrones, et s'intègre avec des schémas via resolvers.",
  },
  {
    name: "@hookform/resolvers",
    category: "Forms",
    version: "5.4.0",
    description: "Validation de formulaires avec des schémas (Zod, Yup, etc.).",
    fonctionnement:
      "Permet de brancher des validateurs externes (Zod, Yup, Joi) à React Hook Form pour une validation déclarative.",
  },
  {
    name: "Zod",
    category: "Forms",
    version: "4.4.3",
    description: "Bibliothèque de validation de schéma TypeScript-first.",
    fonctionnement:
      "Définit des schémas de validation pour les données (objets, chaînes, nombres) avec des erreurs détaillées et une inférence de types.",
  },

  // ===== STATE MANAGEMENT =====
  {
    name: "Zustand",
    category: "State Management",
    version: "5.0.13",
    description:
      "Solution de gestion d'état minimaliste et puissante pour React.",
    fonctionnement:
      "Crée des stores avec des fonctions de mise à jour simples, basés sur des hooks et sans boilerplate.",
  },

  // ===== DATABASE & ORM =====
  {
    name: "Prisma",
    category: "Database",
    version: "7.8.0",
    description:
      "ORM moderne pour Node.js avec une interface type-safe et un schéma déclaratif.",
    fonctionnement:
      "Définit le modèle de données dans un fichier schema.prisma, génère un client type-safe pour interagir avec la base de données.",
  },
  {
    name: "@prisma/client",
    category: "Database",
    version: "7.8.0",
    description:
      "Client auto-généré pour interagir avec la base de données via Prisma.",
    fonctionnement:
      "Exporte des méthodes pour effectuer des requêtes CRUD avec autocomplétion et typage statique.",
  },
  {
    name: "@prisma/adapter-pg",
    category: "Database",
    version: "7.8.0",
    description: "Adaptateur PostgreSQL pour Prisma Accelerate.",
    fonctionnement:
      "Permet à Prisma de se connecter à une base de données PostgreSQL via un adaptateur spécifique.",
  },
  {
    name: "pg",
    category: "Database",
    version: "8.21.0",
    description: "Client PostgreSQL natif pour Node.js.",
    fonctionnement:
      "Utilisé comme driver de connexion sous‑jacente pour Prisma ou pour des requêtes SQL directes.",
  },

  // ===== AUTHENTIFICATION =====
  {
    name: "better-auth",
    category: "Auth",
    version: "1.6.11",
    description:
      "Solution d'authentification robuste avec support de multiples fournisseurs.",
    fonctionnement:
      "Gère l'inscription, la connexion, les sessions et l'autorisation via des providers (email/mot de passe, OAuth, etc.).",
  },

  // ===== DEV TOOLS =====
  {
    name: "ts-morph",
    category: "Dev Tools",
    version: "28.0.0",
    description:
      "Bibliothèque pour manipuler le code TypeScript (AST) de manière programmatique.",
    fonctionnement:
      "Permet de lire, modifier et générer du code TypeScript à l'aide d'une API orientée objet, utile pour les générateurs de code.",
  },
  {
    name: "@monaco-editor/react",
    category: "Dev Tools",
    version: "4.7.0",
    description: "Éditeur de code Monaco intégré à React (IDE en ligne).",
    fonctionnement:
      "Affiche un éditeur de code complet avec coloration syntaxique, autocomplétion et validation, utilisé pour des pages d'édition.",
  },

  // ===== THEME =====
  {
    name: "next-themes",
    category: "Theme",
    version: "0.4.6",
    description:
      "Gestion des thèmes (sombre/clair) pour Next.js avec prise en charge du système.",
    fonctionnement:
      "Fournit un Provider et des hooks pour basculer entre thèmes clair/sombre, en persistant le choix dans le localStorage.",
  },
];
