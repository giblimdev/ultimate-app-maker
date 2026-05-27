// @/app/architecture/filesData.ts
// Source de données utilisée par la page /architecture

export interface ArchitectureFile {
  id: number; // identifiant unique
  order: number; // ordre d'affichage
  //categorie: string; // catégorie du fichier : navigation | UX | design |  store | hoock | Testing | Documentation
  nom: string;
  userstory: string;
  chemin: string;
  role: string;
  description: string;
  export: string; // type d'export (default, named, etc.)
  created: boolean; // fichier créé physiquement
  developped: boolean; // code implémenté
  testet: boolean; // tests écrits
}

export const architectureData: ArchitectureFile[] = [
  // ==================== CORE IA ====================
  {
    id: 1,
    order: 1,
    nom: "orchestrator.ts",
    userstory:
      "En tant que système, je veux orchestrer les appels IA pour générer un projet.",
    chemin: "src/ai/orchestrator.ts",
    role: "Orchestrateur IA",
    description:
      "Coordonne les appels à Ollama (définition, features, stack, schéma) et assemble les résultats.",
    export: "named (orchestrateGeneration, streamGeneration)",
    created: false,
    developped: false,
    testet: false,
  },
  {
    id: 2,
    order: 2,
    nom: "project.service.ts",
    userstory:
      "En tant que développeur, je veux une couche service pour la logique métier des projets.",
    chemin: "src/server/services/project.service.ts",
    role: "Service backend",
    description:
      "Contient la logique de création, mise à jour, suppression de projet, et appel à l’orchestrateur IA.",
    export: "named (ProjectService)",
    created: false,
    developped: false,
    testet: false,
  },
  // ==================== PRISMA ====================
  {
    id: 3,
    order: 3,
    nom: "schema.prisma",
    userstory:
      "En tant que développeur, j’ai besoin d’un schéma de base de données évolutif.",
    chemin: "prisma/schema.prisma",
    role: "Modélisation DB",
    description:
      "Définit les modèles User, Organization, Project, Epic, Feature, etc., avec relations et enums.",
    export: "N/A (fichier de configuration)",
    created: true,
    developped: true,
    testet: false,
  },
  {
    id: 4,
    order: 4,
    nom: "prisma.ts",
    userstory:
      "En tant que développeur, je veux une instance Prisma client réutilisable.",
    chemin: "src/lib/prisma.ts",
    role: "Utilitaire DB",
    description: "Exporte un singleton PrismaClient pour toute l’application.",
    export: "default (prisma)",
    created: false,
    developped: false,
    testet: false,
  },
  {
    id: 5,
    order: 5,
    nom: "seed.ts",
    userstory:
      "En tant que développeur, je veux des données de test réalistes pour la base.",
    chemin: "prisma/seed.ts",
    role: "Script de seed",
    description:
      "Utilise Faker.js pour créer des organisations, utilisateurs, projets et features fictifs.",
    export: "N/A (exécution via `prisma db seed`)",
    created: false,
    developped: false,
    testet: false,
  },
  // ==================== BETTER AUTH ====================
  {
    id: 6,
    order: 6,
    nom: "auth.ts",
    userstory:
      "En tant qu’utilisateur, je veux me connecter et gérer ma session.",
    chemin: "src/lib/auth.ts",
    role: "Configuration Better Auth",
    description:
      "Initialise Better Auth avec les providers (email, OAuth), la stratégie de session et les callbacks.",
    export: "named (auth, handlers)",
    created: false,
    developped: false,
    testet: false,
  },
  {
    id: 7,
    order: 7,
    nom: "middleware.ts",
    userstory: "En tant que système, je dois protéger les routes privées.",
    chemin: "src/middleware.ts",
    role: "Middleware Next.js",
    description:
      "Vérifie l’authentification et redirige vers /login si nécessaire. Protège /dashboard et /admin.",
    export: "default (middleware)",
    created: false,
    developped: false,
    testet: false,
  },
  // ==================== ZUSTAND (STORE) ====================
  {
    id: 8,
    order: 8,
    nom: "auth-store.ts",
    userstory:
      "En tant que développeur, je veux un état global pour l’authentification.",
    chemin: "src/store/auth-store.ts",
    role: "Store Zustand",
    description:
      "Gère l’utilisateur courant, le token, et les actions login/logout.",
    export: "named (useAuthStore)",
    created: false,
    developped: false,
    testet: false,
  },
  {
    id: 9,
    order: 9,
    nom: "project-store.ts",
    userstory:
      "En tant que développeur, je veux stocker le projet actif et ses générations.",
    chemin: "src/store/project-store.ts",
    role: "Store Zustand",
    description:
      "Contient le projet courant, la liste des projets, les résultats IA, et les actions de génération.",
    export: "named (useProjectStore)",
    created: false,
    developped: false,
    testet: false,
  },
  {
    id: 10,
    order: 10,
    nom: "ui-store.ts",
    userstory:
      "En tant qu’utilisateur, je veux que l’interface se souvienne de mes préférences.",
    chemin: "src/store/ui-store.ts",
    role: "Store Zustand",
    description:
      "Gère le thème (dark/light), l’état de la sidebar, les modals ouverts, etc.",
    export: "named (useUIStore)",
    created: false,
    developped: false,
    testet: false,
  },
  // ==================== REACT HOOK FORM + ZOD ====================
  {
    id: 11,
    order: 11,
    nom: "project.schema.ts",
    userstory: "En tant que développeur, je veux valider les données projet.",
    chemin: "src/schemas/project.schema.ts",
    role: "Schéma Zod",
    description:
      "Définit la validation du formulaire projet : name, description, stack, etc.",
    export: "named (ProjectSchema, type ProjectInput)",
    created: false,
    developped: false,
    testet: false,
  },
  {
    id: 12,
    order: 12,
    nom: "project-form.tsx",
    userstory:
      "En tant qu’utilisateur, je veux décrire mon idée via un formulaire clair.",
    chemin: "src/components/forms/project-form.tsx",
    role: "Composant UI",
    description:
      "Utilise useForm de React Hook Form + validation Zod. Gère la soumission et l’appel à l’API de génération.",
    export: "default",
    created: true,
    developped: true,
    testet: false,
  },
  // ==================== PAGES (APP ROUTER) ====================
  {
    id: 13,
    order: 13,
    nom: "page.tsx (landing)",
    userstory:
      "En tant que visiteur, je veux comprendre ce que fait l’application.",
    chemin: "src/app/page.tsx",
    role: "Landing page",
    description:
      "Présentation du produit, fonctionnalités, stack, CTA vers l’inscription.",
    export: "default",
    created: true,
    developped: true,
    testet: false,
  },
  {
    id: 14,
    order: 14,
    nom: "layout.tsx (auth)",
    userstory:
      "En tant qu’utilisateur non connecté, je veux un layout épuré pour l’auth.",
    chemin: "src/app/(auth)/layout.tsx",
    role: "Layout d’authentification",
    description: "Layout minimal sans sidebar ni header, pour login/register.",
    export: "default",
    created: false,
    developped: false,
    testet: false,
  },
  {
    id: 15,
    order: 15,
    nom: "login/page.tsx",
    userstory: "En tant qu’utilisateur, je veux me connecter à mon compte.",
    chemin: "src/app/(auth)/login/page.tsx",
    role: "Page de connexion",
    description:
      "Formulaire email/mot de passe, lien d’inscription, option OAuth (Google/GitHub).",
    export: "default",
    created: false,
    developped: false,
    testet: false,
  },
  {
    id: 16,
    order: 16,
    nom: "register/page.tsx",
    userstory: "En tant que nouvel utilisateur, je veux créer un compte.",
    chemin: "src/app/(auth)/register/page.tsx",
    role: "Page d’inscription",
    description:
      "Formulaire d’inscription avec validation et création automatique d’organisation par défaut.",
    export: "default",
    created: false,
    developped: false,
    testet: false,
  },
  {
    id: 17,
    order: 17,
    nom: "dashboard/layout.tsx",
    userstory:
      "En tant qu’utilisateur connecté, je veux un layout avec sidebar et header.",
    chemin: "src/app/dashboard/layout.tsx",
    role: "Layout principal du dashboard",
    description:
      "Affiche la Sidebar (navigation), le Navbar (profil/notifications) et le contenu principal.",
    export: "default",
    created: true,
    developped: true,
    testet: false,
  },
  {
    id: 18,
    order: 18,
    nom: "dashboard/page.tsx",
    userstory: "En tant qu’utilisateur, je veux voir un résumé de mes projets.",
    chemin: "src/app/dashboard/page.tsx",
    role: "Dashboard home",
    description:
      "Affiche les KPIs (nombre de projets, générations, quota IA), les projets récents, et les activités IA.",
    export: "default",
    created: true,
    developped: false,
    testet: false,
  },
  {
    id: 19,
    order: 19,
    nom: "projects/page.tsx",
    userstory: "En tant qu’utilisateur, je veux lister tous mes projets.",
    chemin: "src/app/dashboard/projects/page.tsx",
    role: "Liste des projets",
    description:
      "Tableau avec recherche, filtres (status, stack), pagination, et actions (génération, suppression).",
    export: "default",
    created: false,
    developped: false,
    testet: false,
  },
  {
    id: 20,
    order: 20,
    nom: "projects/new/page.tsx",
    userstory:
      "En tant qu’utilisateur, je veux créer un nouveau projet via l’IA.",
    chemin: "src/app/dashboard/projects/new/page.tsx",
    role: "Création projet",
    description:
      "Intègre le composant ProjectForm. Après soumission, redirige vers la page de détail du projet généré.",
    export: "default",
    created: false,
    developped: false,
    testet: false,
  },
  {
    id: 21,
    order: 21,
    nom: "projects/[id]/page.tsx",
    userstory:
      "En tant qu’utilisateur, je veux voir le détail d’un projet généré.",
    chemin: "src/app/dashboard/projects/[id]/page.tsx",
    role: "Détail projet",
    description:
      "Onglets : Définition, Features, Stack, Architecture, Base de données, Code généré, Export.",
    export: "default",
    created: false,
    developped: false,
    testet: false,
  },
  {
    id: 22,
    order: 22,
    nom: "api/auth/[...all]/route.ts",
    userstory:
      "En tant qu’API, je dois exposer les endpoints d’authentification.",
    chemin: "src/app/api/auth/[...all]/route.ts",
    role: "API Auth (Better Auth)",
    description:
      "Délègue à Better Auth pour login, register, logout, OAuth, etc.",
    export: "named (GET, POST)",
    created: false,
    developped: false,
    testet: false,
  },
  {
    id: 23,
    order: 23,
    nom: "api/generate/route.ts",
    userstory: "En tant qu’API, je dois exposer un endpoint de génération IA.",
    chemin: "src/app/api/generate/route.ts",
    role: "API Route – génération",
    description:
      "Endpoint POST qui reçoit une description et retourne un flux SSE du contenu généré.",
    export: "named (POST)",
    created: false,
    developped: false,
    testet: false,
  },
  // ==================== COMPOSANTS RÉUTILISABLES ====================
  {
    id: 24,
    order: 24,
    nom: "Sidebar.tsx",
    userstory:
      "En tant qu’utilisateur, je veux naviguer facilement entre les sections.",
    chemin: "src/components/layouts/Sidebar.tsx",
    role: "Composant navigation",
    description:
      "Affiche les liens : Dashboard, Projets, Assistant IA, Templates, Paramètres.",
    export: "default",
    created: true,
    developped: true,
    testet: false,
  },
  {
    id: 25,
    order: 25,
    nom: "DataTable.tsx",
    userstory:
      "En tant qu’utilisateur, je veux voir les données sous forme de tableau triable.",
    chemin: "src/components/ui/DataTable.tsx",
    role: "Composant tableau",
    description:
      "Tableau générique avec pagination, tri, filtres (basé sur TanStack Table).",
    export: "default",
    created: false,
    developped: false,
    testet: false,
  },
  {
    id: 26,
    order: 26,
    nom: "CodeBlock.tsx",
    userstory:
      "En tant qu’utilisateur, je veux voir le code généré avec coloration syntaxique.",
    chemin: "src/components/ui/CodeBlock.tsx",
    role: "Affichage code",
    description:
      "Wrapper autour de prism.js ou shiki pour afficher du code formaté.",
    export: "default",
    created: true,
    developped: true,
    testet: false,
  },
  // ==================== UTILITAIRES GÉNÉRAUX ====================
  {
    id: 27,
    order: 27,
    nom: "mermaid.util.ts",
    userstory:
      "En tant qu’utilisateur, je veux visualiser le schéma DB sous forme de diagramme.",
    chemin: "src/lib/mermaid.util.ts",
    role: "Utilitaire diagrammes",
    description:
      "Convertit un schéma Prisma en code Mermaid (diagramme entité‑relation).",
    export: "named (prismaToMermaid)",
    created: false,
    developped: false,
    testet: false,
  },
  {
    id: 28,
    order: 28,
    nom: "cn.ts",
    userstory:
      "En tant que développeur, je veux fusionner facilement des classes Tailwind.",
    chemin: "src/lib/cn.ts",
    role: "Utilitaire CSS",
    description:
      "Fonction `cn` (wrapper de clsx + tailwind-merge) pour les classes conditionnelles.",
    export: "named (cn)",
    created: true,
    developped: true,
    testet: false,
  },
];
