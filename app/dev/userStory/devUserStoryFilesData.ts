//@/app/dev/userStory/devUserStoryFilesData.ts

export interface ModuleFile {
  path: string;
  displayOrder: number;
  role: string;
  responsibilities: string[];
  fonctionnement: string;
  useby: string[];
  props?: string[];
  imports: string[];
  exports: string[];
  sideEffects: string[];
  status: string;
  type: string;
  note?: string;
}
/*
model UserStory {
  id           String   @id @default(cuid())
  name         String
  displayOrder Int      @default(0)
  description  String?
  slug         String
  projectId    String
  creatorId    String
  isActive     Boolean  @default(true)
  createdAt    DateTime @default(now())
  updatedAt    DateTime @updatedAt

  creator           User              @relation(fields: [creatorId], references: [id])
  project           Project           @relation(fields: [projectId], references: [id], onDelete: Cascade)
  tasks             Task[]
  sprintUserStories SprintUserStory[]
  epicUserStories   EpicUserStory[]

  @@unique([projectId, slug])
  @@index([projectId])
}




*/
export const UserStoryFiles: ModuleFile[] = [
  // ============================================================
  // 1. PAGE NEXT.JS (liste des user stories d'un projet)
  // ============================================================
  {
    path: "app/workspaces/[workspaceId]/teams/[teamId]/projects/[projectId]/user-stories/page.tsx",
    displayOrder: 1,
    role: "Page SSR des user stories d'un projet",
    responsibilities: [
      "Récupérer les paramètres d'URL : workspaceId, teamId, projectId",
      "Charger les données initiales via getUserStories (Server Action)",
      "Passer initialUserStories, projectId, teamId, workspaceId à UserStoryPage",
    ],
    fonctionnement:
      "Server Component async. Point d'entrée du module UserStory pour un projet donné.",
    useby: ["Liens internes / partage d'URL"],
    imports: ["getUserStories (action)", "UserStoryPage"],
    exports: ["default"],
    sideEffects: [],
    status: "to-dev",
    note: "Route : /workspaces/[workspaceId]/teams/[teamId]/projects/[projectId]/user-stories",
    type: "page",
  },

  // ============================================================
  // 2. PAGE NEXT.JS (user stories d'un epic) - optionnel
  // ============================================================
  {
    path: "app/workspaces/[workspaceId]/teams/[teamId]/projects/[projectId]/epics/[epicId]/user-stories/page.tsx",
    displayOrder: 2,
    role: "Page SSR des user stories d'un epic spécifique",
    responsibilities: [
      "Récupérer les paramètres d'URL : workspaceId, teamId, projectId, epicId",
      "Charger les données initiales via getEpicUserStories (Server Action)",
      "Passer initialUserStories, epicId, projectId, teamId, workspaceId à UserStoryPage",
    ],
    fonctionnement:
      "Server Component async. Point d'entrée pour les user stories d'un epic.",
    useby: ["Liens internes / navigation depuis l'epic"],
    imports: ["getEpicUserStories (action)", "UserStoryPage"],
    exports: ["default"],
    sideEffects: [],
    status: "to-dev",
    note: "Route : /workspaces/.../epics/[epicId]/user-stories",
    type: "page",
  },

  // ============================================================
  // 3. PAGE DÉTAIL D'UNE USER STORY (optionnel)
  // ============================================================
  {
    path: "app/workspaces/[workspaceId]/teams/[teamId]/projects/[projectId]/user-stories/[userStoryId]/page.tsx",
    displayOrder: 3,
    role: "Page de détail d'une user story (affichage, tâches associées)",
    responsibilities: [
      "Récupérer les paramètres d'URL : workspaceId, teamId, projectId, userStoryId",
      "Charger les données via getUserStoryById (action)",
      "Afficher la description, les tâches, les epics associés",
    ],
    fonctionnement: "Server Component async. Page de détail.",
    useby: ["Liens depuis le tableau des user stories"],
    imports: ["getUserStoryById", "UserStoryDetail"],
    exports: ["default"],
    sideEffects: [],
    status: "to-dev",
    note: "Route : /workspaces/.../user-stories/[userStoryId]",
    type: "page",
  },

  // ============================================================
  // 4. COMPOSANTS MÉTIER (features/user-story/components/)
  // ============================================================
  {
    path: "features/user-story/components/UserStoryPage.tsx",
    displayOrder: 4,
    role: "Conteneur principal et orchestrateur",
    responsibilities: [
      "Hydrater le store avec les données SSR (setInitialData)",
      "Orchestrer UserStoryHeader, CrudToolbar, CrudTable, UserStoryDialog, UserStoryDeleteDialog",
      "Gérer les états locaux des dialogues",
      "Construire les colonnes via UserStoryColumns",
      "Fournir rowKey='id', onReorder, onMoveUp et onMoveDown à CrudTable",
      "Gérer search/view state",
    ],
    fonctionnement:
      "Composant client. Reçoit initialUserStories, projectId, teamId, workspaceId en props. Utilise useUserStoryStore.",
    useby: [
      "app/workspaces/.../user-stories/page.tsx",
      "app/workspaces/.../epics/[epicId]/user-stories/page.tsx",
    ],
    props: [
      "initialUserStories: UserStory[]",
      "projectId: string",
      "teamId: string",
      "workspaceId: string",
      "epicId?: string", // optionnel, si on filtre par epic
    ],
    imports: [
      "useUserStoryStore",
      "UserStoryHeader",
      "CrudToolbar",
      "CrudTable",
      "UserStoryColumns",
      "UserStoryDialog",
      "UserStoryDeleteDialog",
      "useState",
      "useRouter",
    ],
    exports: ["default"],
    sideEffects: [],
    status: "to-dev",
    note: "Si epicId est fourni, on peut filtrer les user stories ou adapter le lien de création.",
    type: "component",
  },
  {
    path: "features/user-story/components/UserStoryHeader.tsx",
    displayOrder: 5,
    role: "En‑tête informatif",
    responsibilities: [
      "Afficher le titre, le compteur et éventuellement le nom du projet ou de l'epic",
    ],
    fonctionnement: "Composant UI pur.",
    useby: ["features/user-story/components/UserStoryPage.tsx"],
    props: ["count: number", "projectName?: string", "epicName?: string"],
    imports: ["ClipboardList (lucide-react)"],
    exports: ["default"],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "component",
  },
  {
    path: "features/user-story/components/UserStoryColumns.tsx",
    displayOrder: 6,
    role: "Définition des colonnes du tableau",
    responsibilities: [
      "Définir les colonnes : drag handle, nom, slug, description (tronquée), date de création",
      "NE PAS définir la colonne actions (edit/delete/move) : c'est CrudTable qui l'injecte",
    ],
    fonctionnement:
      "Fonction pure getUserStoryColumns() retournant ColumnDef<UserStory>[].",
    useby: ["features/user-story/components/UserStoryPage.tsx"],
    props: ["Aucune"],
    imports: [
      "ColumnDef (tanstack)",
      "DragHandle",
      "format (date-fns)",
      "Badge (ui)",
    ],
    exports: ["getUserStoryColumns"],
    sideEffects: [],
    status: "to-dev",
    note: "Pas de statut propre ; on peut ajouter un indicateur d'activité ou de priorité si présent.",
    type: "component",
  },
  {
    path: "features/user-story/components/UserStoryForm.tsx",
    displayOrder: 7,
    role: "Formulaire création/modification",
    responsibilities: [
      "Gérer les champs : nom, slug, description, actif",
      "Valider avec Zod (CreateUserStorySchema ou UpdateUserStorySchema)",
      "Gérer l'état loading",
    ],
    fonctionnement: "Utilise React Hook Form + zodResolver.",
    useby: ["features/user-story/components/UserStoryDialog.tsx"],
    props: [
      "defaultValues?: Partial<UserStoryFormValues>",
      "onSubmit: (data: UserStoryFormValues) => Promise<void>",
      "loading?: boolean",
    ],
    imports: [
      "useForm",
      "zodResolver",
      "CreateUserStorySchema",
      "Input, Textarea, Switch, Button",
      "Loader2",
    ],
    exports: ["default"],
    sideEffects: [],
    status: "to-dev",
    note: "Le slug peut être généré automatiquement à partir du nom.",
    type: "component",
  },
  {
    path: "features/user-story/components/UserStoryDialog.tsx",
    displayOrder: 8,
    role: "Dialogue unique de création ET de modification (utilise CrudFormDialog)",
    responsibilities: [
      "Gérer l'ouverture/fermeture",
      "Afficher UserStoryForm avec les bonnes valeurs",
      "En mode 'create' : appelle createUserStoryAction",
      "En mode 'edit' : pré‑remplit via userStoryMapper.toForm(userStory), appelle updateUserStoryAction",
      "Afficher les notifications (toast)",
      "Appeler onSuccess() pour rafraîchir le store",
    ],
    fonctionnement: "Wrapper de CrudFormDialog.",
    useby: ["features/user-story/components/UserStoryPage.tsx"],
    props: [
      "mode: 'create' | 'edit'",
      "open: boolean",
      "onOpenChange: (open: boolean) => void",
      "userStory?: UserStory | null",
      "projectId: string",
      "workspaceId: string",
      "teamId: string", // pour revalidation
      "epicId?: string", // si on crée depuis un epic, on peut l'ajouter automatiquement
      "onSuccess: () => void",
    ],
    imports: [
      "CrudFormDialog",
      "UserStoryForm",
      "createUserStoryAction",
      "updateUserStoryAction",
      "userStoryMapper (toForm)",
      "useToast",
    ],
    exports: ["default"],
    sideEffects: [],
    status: "to-dev",
    note: "workspaceId et teamId sont nécessaires pour revalidatePath.",
    type: "component",
  },
  {
    path: "features/user-story/components/UserStoryDeleteDialog.tsx",
    displayOrder: 9,
    role: "Confirmation de suppression (utilise ConfirmDialog)",
    responsibilities: [
      "Afficher un message avec le nom de la user story ciblée",
      "Appeler deleteUserStoryAction",
      "Afficher les notifications",
    ],
    fonctionnement: "Utilise ConfirmDialog.",
    useby: ["features/user-story/components/UserStoryPage.tsx"],
    props: [
      "open: boolean",
      "onOpenChange: (open: boolean) => void",
      "userStory: UserStory | null",
      "projectId: string",
      "workspaceId: string",
      "teamId: string",
      "onSuccess: () => void",
    ],
    imports: ["ConfirmDialog", "deleteUserStoryAction", "useToast"],
    exports: ["default"],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "component",
  },

  // ============================================================
  // 5. DATA LAYER (features/user-story/data/)
  // ============================================================
  {
    path: "features/user-story/data/queries.ts",
    displayOrder: 10,
    role: "Requêtes Prisma (lecture)",
    responsibilities: [
      "getUserStoriesByProject(projectId): Promise<PrismaUserStory[]> — triées par displayOrder ASC",
      "getUserStoryById(id, projectId): Promise<PrismaUserStory | null>",
      "getEpicUserStories(epicId): Promise<PrismaUserStory[]> — via la table de jonction EpicUserStory",
    ],
    fonctionnement: "Fonctions async pures, sans auth/revalidatePath.",
    useby: [
      "actions/user-story/getUserStories.ts",
      "actions/user-story/getEpicUserStories.ts",
    ],
    props: ["Aucune (fonctions)"],
    imports: [
      "prisma (@/lib/prisma)",
      "type UserStory as PrismaUserStory from @prisma/client",
    ],
    exports: [
      "getUserStoriesByProject",
      "getUserStoryById",
      "getEpicUserStories",
    ],
    sideEffects: ["Lecture base"],
    status: "to-dev",
    note: "Ne PAS importer auth() ici.",
    type: "server",
  },
  {
    path: "features/user-story/data/mutations.ts",
    displayOrder: 11,
    role: "Mutations Prisma (écriture)",
    responsibilities: [
      "createUserStory(data, projectId, creatorId, epicId?) — calcule displayOrder = max + 1, et si epicId est fourni, ajoute la relation via EpicUserStory",
      "updateUserStory(id, projectId, data) — vérifie l'appartenance",
      "deleteUserStory(id, projectId) — vérifie l'appartenance",
      "reorderUserStories(projectId, orderedIds) — transaction",
    ],
    fonctionnement: "Fonctions async pures, sans auth/revalidatePath.",
    useby: [
      "actions/user-story/createUserStory.ts",
      "actions/user-story/updateUserStory.ts",
      "actions/user-story/deleteUserStory.ts",
      "actions/user-story/reorderUserStories.ts",
    ],
    props: ["Aucune"],
    imports: [
      "prisma (@/lib/prisma)",
      "UserStoryFormValues (../user-story.types)",
    ],
    exports: [
      "createUserStory",
      "updateUserStory",
      "deleteUserStory",
      "reorderUserStories",
    ],
    sideEffects: ["Écriture base"],
    status: "to-dev",
    note: "La relation avec Epic est gérée dans createUserStory si epicId est fourni.",
    type: "server",
  },

  // ============================================================
  // 6. SERVER ACTIONS (actions/user-story/)
  // ============================================================
  {
    path: "actions/user-story/getUserStories.ts",
    displayOrder: 12,
    role: "Récupérer la liste des user stories d'un projet (SSR)",
    responsibilities: [
      "Vérifier l'authentification",
      "Appeler queries.getUserStoriesByProject(projectId)",
      "Mapper via userStoryMapper.toDto",
    ],
    fonctionnement: "Server Action. Retourne UserStory[].",
    useby: [
      "app/workspaces/.../user-stories/page.tsx",
      "stores/userStoryStore.ts",
    ],
    props: ["projectId: string"],
    imports: ["auth", "getUserStoriesByProject (queries)", "userStoryMapper"],
    exports: ["getUserStories"],
    sideEffects: [],
    status: "to-dev",
    type: "action",
  },
  {
    path: "actions/user-story/getEpicUserStories.ts",
    displayOrder: 13,
    role: "Récupérer les user stories d'un epic spécifique",
    responsibilities: [
      "Vérifier l'authentification",
      "Appeler queries.getEpicUserStories(epicId)",
      "Mapper via userStoryMapper.toDto",
    ],
    fonctionnement: "Server Action.",
    useby: ["app/workspaces/.../epics/[epicId]/user-stories/page.tsx"],
    props: ["epicId: string"],
    imports: ["auth", "getEpicUserStories (queries)", "userStoryMapper"],
    exports: ["getEpicUserStories"],
    sideEffects: [],
    status: "to-dev",
    type: "action",
  },
  {
    path: "actions/user-story/createUserStory.ts",
    displayOrder: 14,
    role: "Créer une user story",
    responsibilities: [
      "Vérifier l'authentification",
      "Valider avec CreateUserStorySchema",
      "Appeler mutations.createUserStory (avec epicId optionnel)",
      "Mapper le résultat",
      "revalidatePath(`/workspaces/${workspaceId}/teams/${teamId}/projects/${projectId}/user-stories`)",
    ],
    fonctionnement: "Server Action.",
    useby: [
      "features/user-story/components/UserStoryDialog.tsx (mode='create')",
    ],
    props: [
      "projectId: string",
      "workspaceId: string",
      "teamId: string",
      "epicId?: string",
      "data: unknown",
    ],
    imports: [
      "auth",
      "CreateUserStorySchema",
      "createUserStory (mutation)",
      "userStoryMapper",
      "revalidatePath",
    ],
    exports: ["createUserStoryAction"],
    sideEffects: [],
    status: "to-dev",
    type: "action",
  },
  {
    path: "actions/user-story/updateUserStory.ts",
    displayOrder: 15,
    role: "Modifier une user story",
    responsibilities: [
      "Vérifier l'authentification",
      "Valider avec UpdateUserStorySchema",
      "Appeler mutations.updateUserStory",
      "revalidatePath",
    ],
    fonctionnement: "Server Action.",
    useby: ["features/user-story/components/UserStoryDialog.tsx (mode='edit')"],
    props: [
      "id: string",
      "projectId: string",
      "workspaceId: string",
      "teamId: string",
      "data: unknown",
    ],
    imports: [
      "auth",
      "UpdateUserStorySchema",
      "updateUserStory (mutation)",
      "revalidatePath",
    ],
    exports: ["updateUserStoryAction"],
    sideEffects: [],
    status: "to-dev",
    type: "action",
  },
  {
    path: "actions/user-story/deleteUserStory.ts",
    displayOrder: 16,
    role: "Supprimer une user story",
    responsibilities: [
      "Vérifier l'authentification",
      "Appeler mutations.deleteUserStory",
      "revalidatePath",
    ],
    fonctionnement: "Server Action.",
    useby: ["features/user-story/components/UserStoryDeleteDialog.tsx"],
    props: [
      "id: string",
      "projectId: string",
      "workspaceId: string",
      "teamId: string",
    ],
    imports: ["auth", "deleteUserStory (mutation)", "revalidatePath"],
    exports: ["deleteUserStoryAction"],
    sideEffects: [],
    status: "to-dev",
    type: "action",
  },
  {
    path: "actions/user-story/reorderUserStories.ts",
    displayOrder: 17,
    role: "Persister le nouvel ordre",
    responsibilities: [
      "Vérifier l'authentification",
      "Appeler mutations.reorderUserStories(projectId, orderedIds)",
      "revalidatePath",
    ],
    fonctionnement: "Server Action.",
    useby: ["stores/userStoryStore.ts (commitReorder)"],
    props: [
      "projectId: string",
      "workspaceId: string",
      "teamId: string",
      "orderedIds: string[]",
    ],
    imports: ["auth", "reorderUserStories (mutation)", "revalidatePath"],
    exports: ["reorderUserStoriesAction"],
    sideEffects: [],
    status: "to-dev",
    type: "action",
  },

  // ============================================================
  // 7. STORE (stores/userStoryStore.ts)
  // ============================================================
  {
    path: "stores/userStoryStore.ts",
    displayOrder: 18,
    role: "État global du module UserStory",
    responsibilities: [
      "Stocker la liste des user stories (pour un projet ou un epic)",
      "setInitialData, applyReorder, rollbackReorder, moveUp, moveDown, clear",
    ],
    fonctionnement: "Store Zustand.",
    useby: ["features/user-story/components/UserStoryPage.tsx"],
    props: ["Aucune"],
    imports: ["create (zustand)", "UserStory (type)"],
    exports: ["useUserStoryStore"],
    sideEffects: [],
    status: "to-dev",
    type: "store",
  },

  // ============================================================
  // 8. TYPES, VALIDATION, MAPPER, CONSTANTES
  // ============================================================
  {
    path: "features/user-story/user-story.types.ts",
    displayOrder: 19,
    role: "Typage métier",
    responsibilities: [
      "UserStory (DTO)",
      "UserStoryFormValues",
      "UserStoryFilters",
    ],
    fonctionnement: "Interfaces TypeScript pures.",
    useby: [
      "features/user-story/*",
      "stores/userStoryStore.ts",
      "actions/user-story/*",
    ],
    props: ["Aucune"],
    imports: ["Aucun"],
    exports: ["UserStory", "UserStoryFormValues", "UserStoryFilters"],
    sideEffects: [],
    status: "to-dev",
    type: "types",
  },
  {
    path: "lib/validation/user-story.ts",
    displayOrder: 20,
    role: "Schémas Zod",
    responsibilities: [
      "CreateUserStorySchema : name (min1), slug (regex), description optionnel, isActive (default true)",
      "UpdateUserStorySchema : CreateUserStorySchema.partial()",
    ],
    fonctionnement: "Exporte les schémas.",
    useby: [
      "features/user-story/components/UserStoryForm.tsx",
      "actions/user-story/createUserStory.ts",
      "actions/user-story/updateUserStory.ts",
    ],
    props: ["Aucune"],
    imports: ["z (zod)"],
    exports: ["CreateUserStorySchema", "UpdateUserStorySchema"],
    sideEffects: [],
    status: "to-dev",
    type: "validation",
  },
  {
    path: "features/user-story/user-story.mapper.ts",
    displayOrder: 21,
    role: "Transformation de données",
    responsibilities: [
      "toDto(prismaUserStory): UserStory",
      "toForm(userStory): UserStoryFormValues",
      "fromForm(values, projectId, creatorId, epicId?): input Prisma",
    ],
    fonctionnement: "Fonctions de mapping pures.",
    useby: [
      "actions/user-story/getUserStories.ts",
      "actions/user-story/createUserStory.ts",
      "features/user-story/components/UserStoryDialog.tsx",
    ],
    props: ["Aucune"],
    imports: [
      "UserStory (type Prisma)",
      "UserStory, UserStoryFormValues (DTO types)",
    ],
    exports: ["userStoryMapper"],
    sideEffects: [],
    status: "to-dev",
    type: "mapper",
  },
  {
    path: "features/user-story/user-story.constants.ts",
    displayOrder: 22,
    role: "Constantes du module",
    responsibilities: [
      "DEFAULT_VIEW = 'table'",
      "DEFAULT_SORT = 'displayOrder'",
    ],
    fonctionnement: "Exporte des valeurs statiques.",
    useby: [
      "features/user-story/components/UserStoryPage.tsx",
      "stores/userStoryStore.ts",
    ],
    props: ["Aucune"],
    imports: ["Aucun"],
    exports: ["DEFAULT_VIEW", "DEFAULT_SORT"],
    sideEffects: [],
    status: "to-dev",
    type: "constants",
  },

  // ============================================================
  // 9. COMPOSANTS GÉNÉRIQUES (déjà existants, référencés)
  // ============================================================
  {
    path: "components/crud/CrudToolbar.tsx",
    displayOrder: 23,
    role: "Barre d'outils CRUD générique",
    responsibilities: ["Recherche", "Création", "Sélecteur de vue", "Refresh"],
    fonctionnement: "UI pure.",
    useby: ["features/user-story/components/UserStoryPage.tsx"],
    props: [
      "searchValue: string",
      "onSearch: (value: string) => void",
      "onCreate: () => void",
      "view: ViewType",
      "onViewChange: (view: ViewType) => void",
      "onRefresh: () => void",
    ],
    imports: ["SearchInput", "ViewSelector", "Button"],
    sideEffects: [],
    exports: ["CrudToolbar"],
    status: "done",
    type: "generic",
  },
  {
    path: "components/crud/CrudTable.tsx",
    displayOrder: 24,
    role: "Tableau CRUD générique avec vues",
    responsibilities: [
      "Rendu conditionnel selon vue",
      "Injection colonne actions",
      "DnD",
      "Gestion états",
    ],
    fonctionnement: "Wrapper conditionnel.",
    useby: ["features/user-story/components/UserStoryPage.tsx"],
    props: [
      "data: UserStory[]",
      "columns: ColumnDef<UserStory>[]",
      "loading: boolean",
      "rowKey: string",
      "onEdit: (row: UserStory) => void",
      "onDelete: (row: UserStory) => void",
      "onOpen?: (row: UserStory) => void",
      "onReorder?: (newData: UserStory[]) => void",
      "onMoveUp?: (row: UserStory) => void",
      "onMoveDown?: (row: UserStory) => void",
      "view: ViewType",
    ],
    imports: [
      "DataTable",
      "CrudActions",
      "CrudEmpty",
      "CrudLoading",
      "dnd-kit",
      "CardGrid",
      "KanbanBoard",
      "TreeView",
    ],
    sideEffects: [],
    exports: ["CrudTable"],
    status: "done",
    type: "generic",
  },
  {
    path: "components/crud/CardGrid.tsx",
    displayOrder: 25,
    role: "Vue cartes",
    responsibilities: ["Afficher les données en grille de cartes"],
    fonctionnement: "UI pure.",
    useby: ["components/crud/CrudTable.tsx"],
    props: ["data: any[]", "renderItem?: (item: any) => React.ReactNode"],
    imports: ["Card (ui)"],
    sideEffects: [],
    exports: ["CardGrid"],
    status: "done",
    type: "generic",
  },
  {
    path: "components/crud/KanbanBoard.tsx",
    displayOrder: 26,
    role: "Vue Kanban",
    responsibilities: [
      "Grouper les données par statut et permettre le drag & drop",
    ],
    fonctionnement: "Utilise dnd-kit.",
    useby: ["components/crud/CrudTable.tsx"],
    props: [
      "data: any[]",
      "groupBy: string",
      "onMove?: (item: any, newStatus: string) => void",
    ],
    imports: ["DndContext", "useSensor", "dnd-kit"],
    sideEffects: [],
    exports: ["KanbanBoard"],
    status: "done",
    type: "generic",
  },
  {
    path: "components/crud/TreeView.tsx",
    displayOrder: 27,
    role: "Vue arborescente",
    responsibilities: ["Afficher les données hiérarchiques"],
    fonctionnement: "État local pour l'expansion.",
    useby: ["components/crud/CrudTable.tsx"],
    props: [
      "data: any[]",
      "childrenKey?: string",
      "renderItem?: (item: any) => React.ReactNode",
    ],
    imports: ["ChevronRight, ChevronDown (lucide-react)"],
    sideEffects: [],
    exports: ["TreeView"],
    status: "done",
    type: "generic",
  },
  {
    path: "components/crud/CrudFormDialog.tsx",
    displayOrder: 28,
    role: "Dialogue générique de formulaire",
    responsibilities: [
      "Afficher une modal",
      "Contenir le formulaire",
      "Gérer submit/cancel",
    ],
    fonctionnement: "Wrapper de Dialog.",
    useby: ["features/user-story/components/UserStoryDialog.tsx"],
    props: [
      "open: boolean",
      "title: string",
      "loading: boolean",
      "onClose: () => void",
      "onSubmit: (data: unknown) => void",
      "children: ReactNode",
    ],
    imports: ["Dialog", "Button"],
    sideEffects: [],
    exports: ["CrudFormDialog"],
    status: "done",
    type: "generic",
  },
  {
    path: "components/crud/ConfirmDialog.tsx",
    displayOrder: 29,
    role: "Dialogue de confirmation",
    responsibilities: [
      "Afficher un message de confirmation",
      "Appeler onConfirm",
    ],
    fonctionnement: "Wrapper de Dialog.",
    useby: ["features/user-story/components/UserStoryDeleteDialog.tsx"],
    props: [
      "open: boolean",
      "onClose: () => void",
      "onConfirm: () => void",
      "title: string",
      "description: string",
      "confirmLabel?: string",
      "loading?: boolean",
    ],
    imports: ["Dialog", "Button"],
    sideEffects: [],
    exports: ["ConfirmDialog"],
    status: "done",
    type: "generic",
  },
];
