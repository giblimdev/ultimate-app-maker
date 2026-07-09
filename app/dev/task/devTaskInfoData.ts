//@/app/dev/task/devTaskInfoData.ts
/*
model Task {
  id           String     @id @default(cuid())
  title        String
  displayOrder Int        @default(0)
  description  String?
  slug         String
  status       TaskStatus @default(TODO)
  priority     Priority   @default(MEDIUM)
  creatorId    String
  userStoryId  String
  isActive     Boolean    @default(true)
  createdAt    DateTime   @default(now())
  updatedAt    DateTime   @updatedAt

  creator     User             @relation(fields: [creatorId], references: [id])
  userStory   UserStory        @relation(fields: [userStoryId], references: [id], onDelete: Cascade)
  assignments TaskAssignment[]

  @@unique([userStoryId, slug])
  @@index([userStoryId])
  @@index([status])
  @@index([priority])
}
*/

export type FileEntry = {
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
  note: string;
};

export const files: FileEntry[] = [
  // ============================================================
  // PAGE NEXT.JS
  // ============================================================
  {
    path: "app/tasks/page.tsx",
    displayOrder: 1,
    role: "Page principale SSR des tâches",
    responsibilities: [
      "Charger les données initiales via Server Action getTasks",
      "Passer initialTasks à TaskPage",
    ],
    fonctionnement: "Server Component async. Point d'entrée du module tasks.",
    useby: ["Navigation principale (menu app)"],
    props: [],
    imports: ["getTasks (action)", "TaskPage"],
    exports: ["default"],
    sideEffects: [],
    status: "to-dev",
    note: "Page accessible depuis le menu principal.",
    type: "page",
  },

  // ============================================================
  // COMPOSANTS MÉTIER (components/task/)
  // ============================================================
  {
    path: "components/task/TaskPage.tsx",
    displayOrder: 2,
    role: "Conteneur principal et orchestrateur de la page Task",
    responsibilities: [
      "Hydrater le store avec les données SSR (setInitialData)",
      "Orchestrer TaskHeader, CrudToolbar, CrudTable, TaskDialog, TaskDeleteDialog",
      "Gérer les états locaux des dialogues : { mode: 'create'|'edit', open: boolean, target: Task|null }",
      "Construire les colonnes via TaskColumns et les passer à CrudTable",
      "Fournir rowKey='id' et onReorder à CrudTable (DnD) : onReorder appelle store.reorderTasks puis store.commitReorder()",
      "Fournir search/view state à CrudToolbar (état local)",
      "Gérer le filtrage par userStory (via paramètre d'URL ou sélecteur)",
    ],
    fonctionnement:
      "Composant client. Reçoit initialTasks en props. Utilise useTaskStore.",
    useby: ["app/tasks/page.tsx"],
    props: ["initialTasks: Task[]"],
    imports: [
      "useTaskStore",
      "TaskHeader",
      "CrudToolbar",
      "CrudTable",
      "TaskColumns",
      "TaskDialog",
      "TaskDeleteDialog",
      "useState",
      "useSearchParams",
    ],
    exports: ["default"],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "component",
  },
  {
    path: "components/task/TaskHeader.tsx",
    displayOrder: 3,
    role: "En-tête informatif",
    responsibilities: ["Afficher le titre, la description et le compteur"],
    fonctionnement: "Composant UI pur, sans état.",
    useby: ["components/task/TaskPage.tsx"],
    props: ["count: number", "userStoryName?: string"],
    imports: ["ListTodo (lucide-react)"],
    exports: [""],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "component",
  },
  {
    path: "components/task/TaskColumns.tsx",
    displayOrder: 4,
    role: "Définition des colonnes de données du tableau",
    responsibilities: [
      "Définir les colonnes : drag handle, titre, statut (badge), priorité (badge), userStory (nom), date de création",
      "NE PAS définir la colonne actions (edit/delete) : c'est CrudTable qui l'injecte",
    ],
    fonctionnement:
      "Fonction pure getTaskColumns() qui retourne ColumnDef<Task>[].",
    useby: ["components/task/TaskPage.tsx"],
    props: ["Aucune (fonction sans paramètre)"],
    imports: [
      "ColumnDef (tanstack)",
      "DragHandle",
      "format (date-fns)",
      "Badge (ui)",
      "TaskStatus, Priority (enums)",
    ],
    exports: [""],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "component",
  },
  {
    path: "components/task/TaskForm.tsx",
    displayOrder: 5,
    role: "Formulaire création/modification",
    responsibilities: [
      "Gérer les champs : titre, description, statut, priorité, userStoryId, slug, assignations (multi-select d'utilisateurs)",
      "Valider avec Zod (CreateTaskSchema ou UpdateTaskSchema)",
      "Gérer l'état loading",
      "Récupérer les listes de userStories et d'utilisateurs via props",
    ],
    fonctionnement: "Utilise React Hook Form + zodResolver.",
    useby: ["components/task/TaskDialog.tsx"],
    props: [
      "defaultValues?: Partial<TaskFormValues>",
      "onSubmit: (data: TaskFormValues) => Promise<void>",
      "loading?: boolean",
      "userStories: UserStory[]",
      "users: User[]",
    ],
    imports: [
      "useForm (react-hook-form)",
      "zodResolver",
      "CreateTaskSchema",
      "Input, Textarea, Select, MultiSelect, Button (ui)",
      "Loader2 (lucide-react)",
    ],
    exports: [""],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "component",
  },
  {
    path: "components/task/TaskDialog.tsx",
    displayOrder: 6,
    role: "Dialogue unique de création ET de modification d'une tâche",
    responsibilities: [
      "Gérer l'ouverture et la fermeture du dialogue",
      "Afficher TaskForm avec les bonnes valeurs par défaut",
      "En mode 'create' : formulaire vide, appelle createTaskAction",
      "En mode 'edit' : pré-remplir via task.mapper.toForm(task), appelle updateTaskAction",
      "Afficher les notifications de succès ou d'erreur (useToast)",
      "Appeler onSuccess() pour rafraîchir le store",
    ],
    fonctionnement: "Composant contrôlé unique. Utilise CrudFormDialog.",
    useby: ["components/task/TaskPage.tsx"],
    props: [
      "mode: 'create' | 'edit'",
      "open: boolean",
      "onOpenChange: (open: boolean) => void",
      "task?: Task | null",
      "onSuccess: () => void",
      "userStories: UserStory[]",
      "users: User[]",
    ],
    imports: [
      "CrudFormDialog",
      "TaskForm",
      "createTaskAction",
      "updateTaskAction",
      "task.mapper (toForm)",
      "useToast",
    ],
    exports: [""],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "component",
  },
  {
    path: "components/task/TaskDeleteDialog.tsx",
    displayOrder: 7,
    role: "Confirmation de suppression",
    responsibilities: [
      "Afficher un message de confirmation avec le titre de la tâche",
      "Appeler deleteTaskAction au clic sur Confirmer",
      "Afficher les notifications de succès ou d'erreur",
    ],
    fonctionnement: "Utilise ConfirmDialog (générique).",
    useby: ["components/task/TaskPage.tsx"],
    props: [
      "open: boolean",
      "onOpenChange: (open: boolean) => void",
      "task: Task | null",
      "onSuccess: () => void",
    ],
    imports: ["ConfirmDialog", "deleteTaskAction", "useToast"],
    exports: [""],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "component",
  },

  // ============================================================
  // SERVER (features/task/data/)
  // ============================================================
  {
    path: "features/task/data/queries.ts",
    displayOrder: 8,
    role: "Requêtes Prisma (lecture) pour les tâches",
    responsibilities: [
      "getTasksByUser(userId, filters?: { userStoryId?: string, status?: TaskStatus }): Promise<Task[]>",
      "getTaskById(id, userId): Promise<Task | null>",
      "getTasksByUserStory(userStoryId, userId): Promise<Task[]>",
    ],
    fonctionnement:
      "Appels directs prisma.task.findMany / findFirst. Filtre userId obligatoire.",
    useby: ["actions/task/getTasks.ts"],
    props: ["Aucune (fonctions)"],
    imports: [
      "import prisma from @/lib/prisma;",
      "import type { Task, TaskStatus } from @/lib/generated/prisma/client;",
    ],
    exports: [""],
    sideEffects: [],
    status: "to-dev",
    note: "La récupération doit respecter les droits : soit créateur, soit assigné. À définir.",
    type: "server",
  },
  {
    path: "features/task/data/mutations.ts",
    displayOrder: 9,
    role: "Mutations Prisma (écriture) pour les tâches",
    responsibilities: [
      "createTask(data, userId) — inclut les assignations (createMany)",
      "updateTask(id, userId, data) — met à jour les assignations (deleteMany + createMany)",
      "deleteTask(id, userId) — cascade sur TaskAssignment",
      "reorderTasks(userId, orderedIds: string[]) -> transaction prisma.$transaction",
    ],
    fonctionnement: "Fonctions pures, sans auth() ni revalidatePath.",
    useby: [
      "actions/task/createTask.ts",
      "actions/task/updateTask.ts",
      "actions/task/deleteTask.ts",
      "actions/task/reorderTasks.ts",
    ],
    props: ["Aucune (fonctions)"],
    imports: [
      "import prisma from @/lib/prisma;",
      "import type { Task, TaskAssignment, Prisma } from @/lib/generated/prisma/client;",
    ],
    exports: [""],
    sideEffects: [],
    status: "to-dev",
    note: "Les assignations sont gérées via un tableau de userIds dans le formulaire.",
    type: "server",
  },

  // ============================================================
  // SERVER ACTIONS (actions/task/)
  // ============================================================
  {
    path: "actions/task/getTasks.ts",
    displayOrder: 10,
    role: "Récupérer la liste des tâches (SSR)",
    responsibilities: [
      "Vérifier l'authentification via auth()",
      "Appeler queries.getTasksByUser(session.user.id, filters)",
      "Mapper les résultats Prisma en DTO via task.mapper.toDto",
    ],
    fonctionnement: "Server Action. Retourne Task[].",
    useby: ["app/tasks/page.tsx", "stores/taskStore.ts (refresh)"],
    props: ["filters?: { userStoryId?: string; status?: TaskStatus }"],
    imports: [
      "import { auth } from @/lib/auth/auth;",
      "getTasksByUser (queries)",
      "task.mapper (toDto)",
    ],
    exports: [""],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "action",
  },
  {
    path: "actions/task/createTask.ts",
    displayOrder: 11,
    role: "Créer une tâche",
    responsibilities: [
      "Vérifier l'authentification",
      "Valider les données avec CreateTaskSchema (Zod)",
      "Appeler mutations.createTask",
      "revalidatePath('/tasks')",
    ],
    fonctionnement: "Server Action. Retourne { success, data?, error? }.",
    useby: ["components/task/TaskDialog.tsx (mode='create')"],
    props: ["data: TaskFormValues"],
    imports: [
      "auth",
      "CreateTaskSchema",
      "createTask (mutation)",
      "revalidatePath",
    ],
    exports: [""],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "action",
  },
  {
    path: "actions/task/updateTask.ts",
    displayOrder: 12,
    role: "Modifier une tâche",
    responsibilities: [
      "Vérifier l'authentification",
      "Vérifier la propriété via userId dans la mutation",
      "Valider les données avec UpdateTaskSchema",
      "Appeler mutations.updateTask",
      "revalidatePath('/tasks')",
    ],
    fonctionnement: "Server Action. Retourne { success, data?, error? }.",
    useby: ["components/task/TaskDialog.tsx (mode='edit')"],
    props: ["id: string", "data: Partial<TaskFormValues>"],
    imports: [
      "auth",
      "UpdateTaskSchema",
      "updateTask (mutation)",
      "task.mapper (toDto)",
      "revalidatePath",
    ],
    exports: [""],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "action",
  },
  {
    path: "actions/task/deleteTask.ts",
    displayOrder: 13,
    role: "Supprimer une tâche",
    responsibilities: [
      "Vérifier l'authentification",
      "Vérifier la propriété via userId",
      "Appeler mutations.deleteTask",
      "revalidatePath('/tasks')",
    ],
    fonctionnement: "Server Action. Retourne { success, error? }.",
    useby: ["components/task/TaskDeleteDialog.tsx"],
    props: ["id: string"],
    imports: ["auth", "deleteTask (mutation)", "revalidatePath"],
    exports: [""],
    sideEffects: [],
    status: "to-dev",
    note: "Hard delete (cascade).",
    type: "action",
  },
  {
    path: "actions/task/reorderTasks.ts",
    displayOrder: 14,
    role: "Persister le nouvel ordre des tâches",
    responsibilities: [
      "Vérifier l'authentification",
      "Appeler mutations.reorderTasks(userId, orderedIds)",
      "revalidatePath('/tasks')",
    ],
    fonctionnement: "Server Action. Reçoit un tableau d'IDs ordonnés.",
    useby: ["stores/taskStore.ts (commitReorder)"],
    props: ["orderedIds: string[]"],
    imports: ["auth", "reorderTasks (mutation)", "revalidatePath"],
    exports: [""],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "action",
  },

  // ============================================================
  // STORE ZUSTAND
  // ============================================================
  {
    path: "stores/taskStore.ts",
    displayOrder: 15,
    role: "État global du module Task",
    responsibilities: [
      "Stocker la liste des tâches",
      "setInitialData(tasks) : hydratation SSR",
      "refresh() : recharge via getTasks",
      "reorderTasks(newOrder) : optimistic update avec snapshot",
      "rollbackReorder() : restaure le snapshot",
      "commitReorder() : appelle reorderTasks puis vide le snapshot",
      "clear() : reset du store",
      "Stocker les filtres actifs (userStoryId, status) pour les refresh",
    ],
    fonctionnement: "Store Zustand avec snapshot mémoire.",
    useby: ["components/task/TaskPage.tsx"],
    props: ["Aucune"],
    imports: [
      "create (zustand)",
      "Task (type)",
      "getTasks (action)",
      "reorderTasks (action)",
    ],
    exports: [""],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "store",
  },

  // ============================================================
  // VALIDATION, TYPES, MAPPER, CONSTANTES
  // ============================================================
  {
    path: "lib/validation/task.ts",
    displayOrder: 16,
    role: "Schémas Zod pour les tâches",
    responsibilities: [
      "CreateTaskSchema : title, description (optional), status (enum), priority (enum), userStoryId (uuid), slug (regex), assignedUserIds (array)",
      "UpdateTaskSchema : CreateTaskSchema.partial()",
    ],
    fonctionnement: "Exporte les schémas utilisés côté client et serveur.",
    useby: [
      "components/task/TaskForm.tsx",
      "actions/task/createTask.ts",
      "actions/task/updateTask.ts",
    ],
    props: ["Aucune"],
    imports: ["z (zod)", "TaskStatus, Priority (enums)"],
    exports: [""],
    sideEffects: [],
    status: "to-dev",
    note: "Le slug peut être généré automatiquement (slugify) ou saisi. Unicité assurée par @@unique([userStoryId, slug]).",
    type: "validation",
  },
  {
    path: "features/task/task.types.ts",
    displayOrder: 17,
    role: "Typage métier pour les tâches",
    responsibilities: [
      "Task (DTO) : { id, title, slug, description, status, priority, userStoryId, displayOrder, createdAt, updatedAt, creatorId, assignments? }",
      "TaskFormValues : { title, description, status, priority, userStoryId, slug?, assignedUserIds: string[] }",
      "TaskFilters : { search?: string; status?: TaskStatus; userStoryId?: string }",
    ],
    fonctionnement: "Interfaces TypeScript pures, sans dépendance Prisma.",
    useby: [
      "features/task/task.mapper.ts",
      "stores/taskStore.ts",
      "components/task/*",
      "actions/task/*",
    ],
    props: ["Aucune"],
    imports: ["TaskStatus, Priority (enums)"],
    exports: [""],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "validation",
  },
  {
    path: "features/task/task.mapper.ts",
    displayOrder: 18,
    role: "Transformation de données pour les tâches",
    responsibilities: [
      "toDto(prismaTask): Task — Prisma -> UI",
      "toForm(task): TaskFormValues — Task -> valeurs par défaut du formulaire",
      "fromForm(values): CreateTaskInput — formulaire -> input Prisma (incluant les assignations)",
    ],
    fonctionnement: "Fonctions de mapping pures.",
    useby: ["actions/task/getTasks.ts", "components/task/TaskDialog.tsx"],
    props: ["Aucune"],
    imports: ["Task (prisma type)", "Task, TaskFormValues (DTO types)"],
    exports: [""],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "validation",
  },
  {
    path: "features/task/task.constants.ts",
    displayOrder: 19,
    role: "Constantes du module Task",
    responsibilities: [
      "DEFAULT_VIEW = 'table'",
      "DEFAULT_SORT = 'displayOrder'",
      "PAGE_SIZE = 20",
      "TASK_STATUS_OPTIONS = [...]",
      "PRIORITY_OPTIONS = [...]",
    ],
    fonctionnement: "Exporte des valeurs statiques réutilisées.",
    useby: [
      "components/task/TaskPage.tsx",
      "components/task/TaskColumns.tsx",
      "components/task/TaskForm.tsx",
      "stores/taskStore.ts",
    ],
    props: ["Aucune"],
    imports: ["Aucun"],
    exports: [""],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "validation",
  },
];
