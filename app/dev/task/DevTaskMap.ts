// app/workspace/DevTaskRoadMaps.ts
/*
Phase 1 : Fondations (aucune dépendance métier)
features/task/task.types.ts
Pourquoi d’abord ? C’est la base pure TypeScript. Tous les autres fichiers vont importer Task, TaskFormValues, etc.

features/task/task.constants.ts
Pourquoi ensuite ? Contient les listes statiques (statuts, priorités). Indépendant, mais utilisé par les colonnes, le formulaire et le store.

lib/validation/task.ts
Pourquoi ici ? Dépend des types (enums) et de Zod. Il est utilisé par les Actions et le formulaire. Il faut qu’il existe avant de coder les Actions.

features/task/task.mapper.ts
Pourquoi ici ? Dépend des types Prisma (qu'on aura générés) et des DTO définis dans task.types.ts. Il est utilisé par les Actions (pour toDto) et le Dialog (pour toForm). On peut le faire en parallèle du validateur.

Phase 2 : Couche Serveur (accès à la BDD)
features/task/data/queries.ts
Pourquoi maintenant ? Dépend du client Prisma et des types. Il ne dépend pas des Actions. C’est la couche pure lecture.

features/task/data/mutations.ts
Pourquoi après les queries ? Même principe. Dépend de Prisma. On peut les développer en parallèle. Elles seront appelées par les Actions.

Phase 3 : Server Actions (pont entre le front et le serveur)
actions/task/getTasks.ts
Pourquoi là ? Dépend de auth(), de queries, et du mapper. C'est l'une des Actions les plus simples. Commencer par la lecture est rassurant.

actions/task/createTask.ts
Pourquoi ensuite ? Dépend de la validation (CreateTaskSchema), de mutations.createTask, et de revalidatePath.

actions/task/updateTask.ts
Dépend du schéma de mise à jour et de mutations.updateTask.

actions/task/deleteTask.ts
Dépend de mutations.deleteTask. Très simple.

actions/task/reorderTasks.ts
Dépend de mutations.reorderTasks. On peut le faire à la fin des Actions, car il n'est utilisé que par le store pour le DnD.

Phase 4 : État Client (Store Zustand)
stores/taskStore.ts
Pourquoi maintenant ? Dépend des Types, des Actions (getTasks, reorderTasks). Il est utilisé par la page et les composants UI. Une fois le store prêt, on peut commencer l'interface.

Phase 5 : Composants UI (du plus petit/indépendant au plus gros)
components/task/TaskHeader.tsx
Pourquoi en premier ? C'est un composant "pur" (juste des props, pas de logique store ni de dialogue). Idéal pour commencer.

components/task/TaskColumns.tsx
Pourquoi ensuite ? C'est une fonction pure qui ne dépend que des types et des icônes. Aucun store ni action.

components/task/TaskForm.tsx
Pourquoi maintenant ? Dépend de React Hook Form, du schéma de validation, et des listes (userStories, users). Il ne déclenche pas les actions lui-même (il reçoit onSubmit en prop). On peut le tester indépendamment avec des props mockées.

components/task/TaskDeleteDialog.tsx
Pourquoi avant le Dialog principal ? C'est un petit wrapper autour de ConfirmDialog. Il dépend juste de deleteTaskAction.

components/task/TaskDialog.tsx
Pourquoi maintenant ? C'est le gros composant qui orchestre le formulaire. Il dépend de TaskForm, de CrudFormDialog, et des Actions (createTaskAction, updateTaskAction). Il a besoin que les actions existent.

components/task/TaskPage.tsx
Pourquoi avant la page Next.js ? C'est le composant client principal. Il dépend du Store, de tous les sous-composants (Header, CrudTable, Dialogs), et de CrudToolbar/CrudTable génériques. Il faut que tout le reste soit prêt.

Phase 6 : Point d'entrée (Page Next.js)
app/tasks/page.tsx
Pourquoi à la fin ? C'est le Server Component qui importe getTasks et TaskPage. Il n'a quasiment aucune logique. On le fait en dernier pour pouvoir immédiatement voir le résultat final une fois toutes les pièces assemblées.

Récapitulatif de l'ordre (numéros) :

task.types.ts

task.constants.ts

validation/task.ts

task.mapper.ts

data/queries.ts

data/mutations.ts

actions/getTasks.ts

actions/createTask.ts

actions/updateTask.ts

actions/deleteTask.ts

actions/reorderTasks.ts

stores/taskStore.ts 

components/TaskHeader.tsx

components/TaskColumns.tsx

components/TaskForm.tsx

components/TaskDeleteDialog.tsx

components/TaskDialog.tsx

components/TaskPage.tsx

app/tasks/page.tsx
*/
export type RoadmapItem = {
  phase: string;
  phaseNumber: number;
  filePath: string;
  status: "✅ Fait" | "⏳ En cours" | "❌ À faire";
  description?: string;
  dependencies?: string[];
  note?: string;
};

export const taskRoadmap: RoadmapItem[] = [
  // ============================================================
  // Phase 1 — Fondations (types, constantes, validation, mapper)
  // ============================================================
  {
    phase: "Fondations",
    phaseNumber: 1,
    filePath: "features/task/task.types.ts",
    status: "❌ À faire",
    description:
      "Définition des types métier : Task, TaskFormValues, TaskFilters.",
    dependencies: [],
    note: "Base pure TypeScript. Aucune dépendance externe (sauf les enums Prisma à importer).",
  },
  {
    phase: "Fondations",
    phaseNumber: 1,
    filePath: "features/task/task.constants.ts",
    status: "❌ À faire",
    description: "Constantes : statuts, priorités, vue par défaut, etc.",
    dependencies: [],
    note: "Indépendant, utilisé par les colonnes, le formulaire et le store.",
  },
  {
    phase: "Fondations",
    phaseNumber: 1,
    filePath: "lib/validation/task.ts",
    status: "❌ À faire",
    description: "Schémas Zod : CreateTaskSchema, UpdateTaskSchema.",
    dependencies: ["task.types.ts"],
    note: "Dépend des enums (TaskStatus, Priority) et de Zod. Utilisé par les Actions et le formulaire.",
  },
  {
    phase: "Fondations",
    phaseNumber: 1,
    filePath: "features/task/task.mapper.ts",
    status: "❌ À faire",
    description:
      "Mapping : toDto (Prisma → DTO), toForm (DTO → valeurs formulaire), fromForm (formulaire → Prisma).",
    dependencies: ["task.types.ts"],
    note: "Dépend des types Prisma générés et des DTO. Utilisé par les Actions et le Dialog.",
  },

  // ============================================================
  // Phase 2 — Couche Serveur (queries & mutations)
  // ============================================================
  {
    phase: "Serveur (accès BDD)",
    phaseNumber: 2,
    filePath: "features/task/data/queries.ts",
    status: "❌ À faire",
    description:
      "Requêtes Prisma : getTasksByUser, getTaskById, getTasksByUserStory.",
    dependencies: [],
    note: "Lecture pure. Filtre userId obligatoire pour la sécurité.",
  },
  {
    phase: "Serveur (accès BDD)",
    phaseNumber: 2,
    filePath: "features/task/data/mutations.ts",
    status: "❌ À faire",
    description:
      "Mutations Prisma : createTask, updateTask, deleteTask, reorderTasks.",
    dependencies: [],
    note: "Écriture pure. Gère les assignations (TaskAssignment).",
  },

  // ============================================================
  // Phase 3 — Server Actions
  // ============================================================
  {
    phase: "Server Actions",
    phaseNumber: 3,
    filePath: "actions/task/getTasks.ts",
    status: "❌ À faire",
    description:
      "Récupère les tâches de l'utilisateur connecté (avec filtres optionnels).",
    dependencies: [
      "features/task/data/queries.ts",
      "features/task/task.mapper.ts",
    ],
    note: "Vérifie l'authentification via auth().",
  },
  {
    phase: "Server Actions",
    phaseNumber: 3,
    filePath: "actions/task/createTask.ts",
    status: "❌ À faire",
    description: "Crée une tâche, inclut les assignations.",
    dependencies: ["lib/validation/task.ts", "features/task/data/mutations.ts"],
    note: "Revalide le chemin /tasks après succès.",
  },
  {
    phase: "Server Actions",
    phaseNumber: 3,
    filePath: "actions/task/updateTask.ts",
    status: "❌ À faire",
    description: "Met à jour une tâche (et ses assignations).",
    dependencies: ["lib/validation/task.ts", "features/task/data/mutations.ts"],
    note: "Vérifie la propriété via userId.",
  },
  {
    phase: "Server Actions",
    phaseNumber: 3,
    filePath: "actions/task/deleteTask.ts",
    status: "❌ À faire",
    description: "Supprime une tâche (hard delete).",
    dependencies: ["features/task/data/mutations.ts"],
    note: "Vérifie la propriété via userId.",
  },
  {
    phase: "Server Actions",
    phaseNumber: 3,
    filePath: "actions/task/reorderTasks.ts",
    status: "❌ À faire",
    description: "Persiste le nouvel ordre des tâches (transaction).",
    dependencies: ["features/task/data/mutations.ts"],
    note: "Appelée par le store après un drag & drop.",
  },

  // ============================================================
  // Phase 4 — Store Zustand
  // ============================================================
  {
    phase: "Store Zustand",
    phaseNumber: 4,
    filePath: "stores/taskStore.ts",
    status: "❌ À faire",
    description:
      "État global : liste des tâches, reorder optimiste, refresh, filtres.",
    dependencies: [
      "features/task/task.types.ts",
      "actions/task/getTasks.ts",
      "actions/task/reorderTasks.ts",
    ],
    note: "Contient un snapshot pour le rollback en cas d'échec de l'action serveur.",
  },

  // ============================================================
  // Phase 5 — Composants UI (ordre croissant de complexité)
  // ============================================================
  {
    phase: "Composants UI",
    phaseNumber: 5,
    filePath: "components/task/TaskHeader.tsx",
    status: "❌ À faire",
    description: "En-tête avec titre, compteur, éventuel nom de userStory.",
    dependencies: [],
    note: "Composant purement présentational.",
  },
  {
    phase: "Composants UI",
    phaseNumber: 5,
    filePath: "components/task/TaskColumns.tsx",
    status: "❌ À faire",
    description: "Définition des colonnes du tableau (hors colonne actions).",
    dependencies: ["features/task/task.types.ts"],
    note: "Fonction pure retournant ColumnDef<Task>[].",
  },
  {
    phase: "Composants UI",
    phaseNumber: 5,
    filePath: "components/task/TaskForm.tsx",
    status: "❌ À faire",
    description: "Formulaire réactif (React Hook Form + Zod).",
    dependencies: ["lib/validation/task.ts", "features/task/task.types.ts"],
    note: "Reçoit les listes de userStories et d'utilisateurs en props.",
  },
  {
    phase: "Composants UI",
    phaseNumber: 5,
    filePath: "components/task/TaskDeleteDialog.tsx",
    status: "❌ À faire",
    description: "Confirmation de suppression (wrapper de ConfirmDialog).",
    dependencies: ["actions/task/deleteTask.ts"],
    note: "Affiche le titre de la tâche à supprimer.",
  },
  {
    phase: "Composants UI",
    phaseNumber: 5,
    filePath: "components/task/TaskDialog.tsx",
    status: "❌ À faire",
    description: "Dialogue unique pour créer ou éditer une tâche.",
    dependencies: [
      "components/task/TaskForm.tsx",
      "actions/task/createTask.ts",
      "actions/task/updateTask.ts",
    ],
    note: "Utilise CrudFormDialog générique.",
  },
  {
    phase: "Composants UI",
    phaseNumber: 5,
    filePath: "components/task/TaskPage.tsx",
    status: "❌ À faire",
    description:
      "Conteneur principal qui orchestre tous les composants et le store.",
    dependencies: [
      "stores/taskStore.ts",
      "components/task/TaskHeader.tsx",
      "components/task/TaskColumns.tsx",
      "components/task/TaskDialog.tsx",
      "components/task/TaskDeleteDialog.tsx",
    ],
    note: "Client component. Utilise CrudToolbar et CrudTable génériques.",
  },

  // ============================================================
  // Phase 6 — Page Next.js (point d'entrée)
  // ============================================================
  {
    phase: "Page Next.js (SSR)",
    phaseNumber: 6,
    filePath: "app/tasks/page.tsx",
    status: "❌ À faire",
    description:
      "Server Component qui charge les tâches et les passe à TaskPage.",
    dependencies: ["actions/task/getTasks.ts", "components/task/TaskPage.tsx"],
    note: "Aucune logique métier, uniquement le fetch initial.",
  },
];
