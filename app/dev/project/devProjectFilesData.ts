// devProjectFilesData.ts

export type Project = {
  id: string;
  name: string;
  displayOrder: number;
  description?: string;
  slug: string;
  status: "DRAFT" | "IN_PROGRESS" | "COMPLETED" | "ARCHIVED"; // selon enum ProjectStatus
  teamId: string;
  creatorId: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
};

export type ProjectFormValues = {
  name: string;
  description?: string;
  slug: string;
  status: Project["status"];
  isActive: boolean;
};

export const projectFiles = [
  // ============================================================
  // 1. PAGE NEXT.JS
  // ============================================================
  {
    path: "app/workspaces/[workspaceId]/teams/[teamId]/projects/page.tsx",
    displayOrder: 1,
    role: "Page SSR des projets d'une équipe",
    responsibilities: [
      "Récupérer les paramètres d'URL : workspaceId, teamId",
      "Charger les données initiales via getProjects (Server Action)",
      "Passer initialProjects, teamId et workspaceId à ProjectPage",
    ],
    fonctionnement:
      "Server Component async. Point d'entrée du module Project pour une équipe donnée.",
    useby: ["Liens internes / partage d'URL"],
    imports: ["getProjects (action)", "ProjectPage"],
    sideEffects: [],
    exports: ["default"],
    status: "to-dev",
    note: "La route est dynamique : /workspaces/[workspaceId]/teams/[teamId]/projects",
    type: "page",
    why: "Cette page est affichée quand l'utilisateur navigue vers les projets d'une équipe spécifique.",
    dependsOn: ["getProjects (action)", "ProjectPage (component)"],
    testStrategy:
      "Vérifier que la page charge les données et les passe à ProjectPage.",
  },

  // ============================================================
  // 2. COMPOSANTS MÉTIER (features/project/components/)
  // ============================================================
  {
    path: "components/project/ProjectPage.tsx",
    displayOrder: 2,
    role: "Conteneur principal et orchestrateur (comme WorkspacePage/TeamPage)",
    responsibilities: [
      "Hydrater le store avec les données SSR (setInitialData)",
      "Orchestrer ProjectHeader, CrudToolbar, CrudTable, ProjectDialog, ProjectDeleteDialog",
      "Gérer les états locaux des dialogues",
      "Construire les colonnes via ProjectColumns",
      "Fournir rowKey='id', onReorder, onMoveUp et onMoveDown à CrudTable",
      "Gérer search/view state",
    ],
    fonctionnement:
      "Composant client. Reçoit initialProjects, teamId, workspaceId en props. Utilise useProjectStore.",
    useby: ["app/workspaces/[workspaceId]/teams/[teamId]/projects/page.tsx"],
    props: [
      "initialProjects: Project[]",
      "teamId: string",
      "workspaceId: string",
    ],
    imports: [
      "useProjectStore",
      "ProjectHeader",
      "CrudToolbar",
      "CrudTable",
      "ProjectColumns",
      "ProjectDialog",
      "ProjectDeleteDialog",
      "useState",
    ],
    exports: ["default"],
    sideEffects: [],
    status: "to-dev",
    note: "Les flèches (onMoveUp/onMoveDown) doivent être branchées sur le store.",
    type: "component",
  },
  {
    path: "components/project/ProjectHeader.tsx",
    displayOrder: 3,
    role: "En‑tête informatif",
    responsibilities: [
      "Afficher le titre, le compteur et éventuellement le nom de l'équipe",
    ],
    fonctionnement: "Composant UI pur.",
    useby: ["features/project/components/ProjectPage.tsx"],
    props: ["count: number", "teamName?: string"],
    imports: ["FolderKanban (lucide-react)"],
    exports: ["default"],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "component",
  },
  {
    path: "components/project/ProjectColumns.tsx",
    displayOrder: 4,
    role: "Définition des colonnes du tableau",
    responsibilities: [
      "Définir les colonnes : drag handle, nom, slug, statut (badge), date de création",
      "NE PAS définir la colonne actions (edit/delete/move) : c'est CrudTable qui l'injecte",
    ],
    fonctionnement:
      "Fonction pure getProjectColumns() retournant ColumnDef<Project>[].",
    useby: ["features/project/components/ProjectPage.tsx"],
    props: ["Aucune"],
    imports: [
      "ColumnDef (tanstack)",
      "DragHandle",
      "format (date-fns)",
      "Badge (ui)",
    ],
    exports: ["getProjectColumns"],
    sideEffects: [],
    status: "to-dev",
    note: "La colonne drag handle ne doit PAS instancier ses propres listeners.",
    type: "component",
  },
  {
    path: "components/project/ProjectForm.tsx",
    displayOrder: 5,
    role: "Formulaire création/modification",
    responsibilities: [
      "Gérer les champs : nom, slug, description, statut, actif",
      "Valider avec Zod (CreateProjectSchema ou UpdateProjectSchema)",
      "Gérer l'état loading",
    ],
    fonctionnement: "Utilise React Hook Form + zodResolver.",
    useby: ["features/project/components/ProjectDialog.tsx"],
    props: [
      "defaultValues?: Partial<ProjectFormValues>",
      "onSubmit: (data: ProjectFormValues) => Promise<void>",
      "loading?: boolean",
    ],
    imports: [
      "useForm",
      "zodResolver",
      "CreateProjectSchema",
      "Input, Textarea, Select, Switch, Button",
      "Loader2",
    ],
    exports: ["default"],
    sideEffects: [],
    status: "to-dev",
    note: "Le slug peut être généré automatiquement à partir du nom (via slugify).",
    type: "component",
  },
  {
    path: "components/project/ProjectDialog.tsx",
    displayOrder: 6,
    role: "Dialogue unique de création ET de modification (utilise CrudFormDialog)",
    responsibilities: [
      "Gérer l'ouverture/fermeture",
      "Afficher ProjectForm avec les bonnes valeurs",
      "En mode 'create' : appelle createProjectAction",
      "En mode 'edit' : pré‑remplit via projectMapper.toForm(project), appelle updateProjectAction",
      "Afficher les notifications (toast)",
      "Appeler onSuccess() pour rafraîchir le store",
    ],
    fonctionnement: "Wrapper de CrudFormDialog.",
    useby: ["features/project/components/ProjectPage.tsx"],
    props: [
      "mode: 'create' | 'edit'",
      "open: boolean",
      "onOpenChange: (open: boolean) => void",
      "project?: Project | null",
      "teamId: string",
      "onSuccess: () => void",
    ],
    imports: [
      "CrudFormDialog",
      "ProjectForm",
      "createProjectAction",
      "updateProjectAction",
      "projectMapper (toForm)",
      "useToast",
    ],
    exports: ["default"],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "component",
  },
  {
    path: "components/project/ProjectDeleteDialog.tsx",
    displayOrder: 7,
    role: "Confirmation de suppression (utilise ConfirmDialog)",
    responsibilities: [
      "Afficher un message avec le nom du projet ciblé",
      "Appeler deleteProjectAction",
      "Afficher les notifications",
    ],
    fonctionnement: "Utilise ConfirmDialog.",
    useby: ["features/project/components/ProjectPage.tsx"],
    props: [
      "open: boolean",
      "onOpenChange: (open: boolean) => void",
      "project: Project | null",
      "teamId: string",
      "onSuccess: () => void",
    ],
    imports: ["ConfirmDialog", "deleteProjectAction", "useToast"],
    exports: ["default"],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "component",
  },

  // ============================================================
  // 3. DATA LAYER (features/project/data/)
  // ============================================================
  {
    path: "features/project/data/queries.ts",
    displayOrder: 8,
    role: "Requêtes Prisma (lecture) - couche d'accès aux données",
    responsibilities: [
      "getProjectsByTeam(teamId): Promise<PrismaProject[]> — triées par displayOrder ASC",
      "getProjectById(id, teamId): Promise<PrismaProject | null> — vérifie l'appartenance à l'équipe",
    ],
    fonctionnement:
      "Fonctions async pures : pas de auth(), pas de revalidatePath(). Prenent teamId en paramètre explicite.",
    useby: ["actions/project/getProjects.ts"],
    props: ["Aucune (fonctions)"],
    imports: [
      "prisma (@/lib/prisma)",
      "type Project as PrismaProject from @prisma/client",
    ],
    exports: ["getProjectsByTeam", "getProjectById"],
    sideEffects: ["Lecture base"],
    status: "to-dev",
    note: "Ne PAS importer auth() ici.",
    type: "server",
    why: "Séparer l'accès aux données de la logique métier.",
    dependsOn: ["lib/prisma.ts"],
    testStrategy: "Tester les requêtes avec filtre teamId.",
  },
  {
    path: "features/project/data/mutations.ts",
    displayOrder: 9,
    role: "Mutations Prisma (écriture) - couche d'accès aux données",
    responsibilities: [
      "createProject(data, teamId, creatorId) — calcule displayOrder = max(displayOrder de l'équipe) + 1",
      "updateProject(id, teamId, data) — vérifie l'appartenance avant update",
      "deleteProject(id, teamId) — vérifie l'appartenance avant delete",
      "reorderProjects(teamId, orderedIds: string[]) — transaction Prisma met à jour displayOrder = index",
    ],
    fonctionnement:
      "Fonctions async pures, sans auth() ni revalidatePath(). Chaque fonction reçoit teamId explicitement.",
    useby: [
      "actions/project/createProject.ts",
      "actions/project/updateProject.ts",
      "actions/project/deleteProject.ts",
      "actions/project/reorderProjects.ts",
    ],
    props: ["Aucune"],
    imports: ["prisma (@/lib/prisma)", "ProjectFormValues (../project.types)"],
    exports: [
      "createProject",
      "updateProject",
      "deleteProject",
      "reorderProjects",
    ],
    sideEffects: ["Écriture base"],
    status: "to-dev",
    note: "Le displayOrder est calculé à la création.",
    type: "server",
    why: "Réutilisable hors Server Actions.",
    dependsOn: ["lib/prisma.ts"],
    testStrategy: "Tester chaque mutation et la transaction reorder.",
  },

  // ============================================================
  // 4. SERVER ACTIONS (actions/project/)
  // ============================================================
  {
    path: "actions/project/getProjects.ts",
    displayOrder: 10,
    role: "Récupérer la liste des projets (SSR)",
    responsibilities: [
      "Vérifier l'authentification via auth()",
      "Appeler queries.getProjectsByTeam(teamId)",
      "Mapper les résultats via projectMapper.toDto",
    ],
    fonctionnement: "Server Action. Retourne Project[].",
    useby: [
      "app/workspaces/[workspaceId]/teams/[teamId]/projects/page.tsx",
      "stores/projectStore.ts",
    ],
    props: ["teamId: string"],
    imports: ["auth", "getProjectsByTeam (queries)", "projectMapper"],
    exports: ["getProjects"],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "action",
  },
  {
    path: "actions/project/createProject.ts",
    displayOrder: 11,
    role: "Créer un projet",
    responsibilities: [
      "Vérifier l'authentification",
      "Valider avec CreateProjectSchema (safeParse)",
      "Appeler mutations.createProject avec teamId et creatorId (session.user.id)",
      "Mapper le résultat via projectMapper.toDto",
      "revalidatePath(`/workspaces/${workspaceId}/teams/${teamId}/projects`)",
    ],
    fonctionnement:
      "Server Action. Reçoit teamId, workspaceId et data (unknown).",
    useby: ["features/project/components/ProjectDialog.tsx (mode='create')"],
    props: ["teamId: string", "workspaceId: string", "data: unknown"],
    imports: [
      "auth",
      "CreateProjectSchema",
      "createProject (mutation)",
      "projectMapper",
      "revalidatePath",
    ],
    exports: ["createProjectAction"],
    sideEffects: [],
    status: "to-dev",
    note: "workspaceId n'est pas utilisé par la mutation mais sert pour revalidatePath.",
    type: "action",
  },
  {
    path: "actions/project/updateProject.ts",
    displayOrder: 12,
    role: "Modifier un projet",
    responsibilities: [
      "Vérifier l'authentification",
      "Valider avec UpdateProjectSchema",
      "Appeler mutations.updateProject",
      "revalidatePath(`/workspaces/${workspaceId}/teams/${teamId}/projects`)",
    ],
    fonctionnement: "Server Action.",
    useby: ["features/project/components/ProjectDialog.tsx (mode='edit')"],
    props: [
      "id: string",
      "teamId: string",
      "workspaceId: string",
      "data: unknown",
    ],
    imports: [
      "auth",
      "UpdateProjectSchema",
      "updateProject (mutation)",
      "revalidatePath",
    ],
    exports: ["updateProjectAction"],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "action",
  },
  {
    path: "actions/project/deleteProject.ts",
    displayOrder: 13,
    role: "Supprimer un projet",
    responsibilities: [
      "Vérifier l'authentification",
      "Appeler mutations.deleteProject",
      "revalidatePath(`/workspaces/${workspaceId}/teams/${teamId}/projects`)",
    ],
    fonctionnement: "Server Action.",
    useby: ["features/project/components/ProjectDeleteDialog.tsx"],
    props: ["id: string", "teamId: string", "workspaceId: string"],
    imports: ["auth", "deleteProject (mutation)", "revalidatePath"],
    exports: ["deleteProjectAction"],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "action",
  },
  {
    path: "actions/project/reorderProjects.ts",
    displayOrder: 14,
    role: "Persister le nouvel ordre (DnD et flèches)",
    responsibilities: [
      "Vérifier l'authentification",
      "Appeler mutations.reorderProjects(teamId, orderedIds)",
      "revalidatePath(`/workspaces/${workspaceId}/teams/${teamId}/projects`)",
    ],
    fonctionnement:
      "Server Action. Reçoit la liste COMPLÈTE des ids dans le nouvel ordre.",
    useby: ["stores/projectStore.ts (commitReorder)"],
    props: ["teamId: string", "workspaceId: string", "orderedIds: string[]"],
    imports: ["auth", "reorderProjects (mutation)", "revalidatePath"],
    exports: ["reorderProjectsAction"],
    sideEffects: [],
    status: "to-dev",
    note: "Un seul point d'entrée de persistance.",
    type: "action",
  },

  // ============================================================
  // 5. STORE (stores/projectStore.ts)
  // ============================================================
  {
    path: "stores/projectStore.ts",
    displayOrder: 15,
    role: "État global du module Project",
    responsibilities: [
      "Stocker la liste des projets (pour une équipe donnée)",
      "setInitialData(projects) : hydratation SSR",
      "refresh(teamId) : recharge via getProjects",
      "reorderProjects(newOrder) : optimistic update avec snapshot",
      "moveUp(id) / moveDown(id) : swap local avec le voisin",
      "rollbackReorder() : restaure le snapshot si commitReorder échoue",
      "commitReorder() : appelle reorderProjectsAction puis vide le snapshot",
      "clear() : reset",
    ],
    fonctionnement: "Store Zustand.",
    useby: ["features/project/components/ProjectPage.tsx"],
    props: ["Aucune"],
    imports: [
      "create (zustand)",
      "Project (type)",
      "getProjects (action)",
      "reorderProjectsAction",
    ],
    exports: ["useProjectStore"],
    sideEffects: [],
    status: "to-dev",
    note: "Similaire à workspaceStore et teamStore.",
    type: "store",
  },

  // ============================================================
  // 6. TYPES, VALIDATION, MAPPER, CONSTANTES
  // ============================================================
  {
    path: "features/project/project.types.ts",
    displayOrder: 16,
    role: "Typage métier",
    responsibilities: ["Project (DTO)", "ProjectFormValues", "ProjectFilters"],
    fonctionnement: "Interfaces TypeScript pures.",
    useby: [
      "features/project/*",
      "stores/projectStore.ts",
      "actions/project/*",
    ],
    props: ["Aucune"],
    imports: ["Aucun"],
    exports: ["Project", "ProjectFormValues", "ProjectFilters"],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "types",
  },
  {
    path: "lib/validation/project.ts",
    displayOrder: 17,
    role: "Schémas Zod",
    responsibilities: [
      "CreateProjectSchema : name (min1), slug (regex), description optionnel, status (enum), isActive (default true)",
      "UpdateProjectSchema : CreateProjectSchema.partial()",
    ],
    fonctionnement: "Exporte les schémas.",
    useby: [
      "features/project/components/ProjectForm.tsx",
      "actions/project/createProject.ts",
      "actions/project/updateProject.ts",
    ],
    props: ["Aucune"],
    imports: ["z (zod)"],
    exports: ["CreateProjectSchema", "UpdateProjectSchema"],
    sideEffects: [],
    status: "to-dev",
    note: "Le slug doit correspondre à une regex similaire aux autres modules.",
    type: "validation",
  },
  {
    path: "features/project/project.mapper.ts",
    displayOrder: 18,
    role: "Transformation de données",
    responsibilities: [
      "toDto(prismaProject): Project — Prisma -> DTO",
      "toForm(project): ProjectFormValues — Project -> valeurs du formulaire",
      "fromForm(values, teamId, creatorId): ProjectFormValues -> input Prisma",
    ],
    fonctionnement: "Fonctions de mapping pures.",
    useby: [
      "actions/project/getProjects.ts",
      "actions/project/createProject.ts",
      "features/project/components/ProjectDialog.tsx",
    ],
    props: ["Aucune"],
    imports: [
      "Project (type Prisma)",
      "Project, ProjectFormValues (DTO types)",
    ],
    exports: ["projectMapper"],
    sideEffects: [],
    status: "to-dev",
    note: "fromForm doit générer le slug via slugify.",
    type: "mapper",
  },
  {
    path: "features/project/project.constants.ts",
    displayOrder: 19,
    role: "Constantes du module",
    responsibilities: [
      "DEFAULT_VIEW = 'table'",
      "DEFAULT_SORT = 'displayOrder'",
    ],
    fonctionnement: "Exporte des valeurs statiques.",
    useby: [
      "features/project/components/ProjectPage.tsx",
      "stores/projectStore.ts",
    ],
    props: ["Aucune"],
    imports: ["Aucun"],
    exports: ["DEFAULT_VIEW", "DEFAULT_SORT"],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "constants",
  },

  // ============================================================
  // 7. COMPOSANTS GÉNÉRIQUES RÉUTILISÉS (déjà existants)
  // ============================================================
  // On ne les recrée pas, ils sont partagés.
];
