// app/dev/File/DevFileRoadMaps.ts

/*
1. Fondations	features/file/file.types.ts (inclure displayOrder dans le DTO)	Aucune
features/file/file.constants.ts	Aucune
lib/validation/file.ts	file.types.ts
features/file/file.mapper.ts	file.types.ts + types Prisma
2. Serveur	features/file/data/queries.ts (ajouter orderBy: { displayOrder: 'asc' })	Client Prisma
features/file/data/mutations.ts (ajouter create avec calcul du displayOrder et reorderFiles)	Client Prisma
3. Actions	actions/file/getFiles.ts	queries, mapper
actions/file/createFile.ts	validation, mutations
actions/file/updateFile.ts	validation, mutations
actions/file/deleteFile.ts	mutations
actions/file/reorderFiles.ts (NOUVEAU)	mutations
4. Store	stores/fileStore.ts (ajouter snapshot, reorderFiles, rollbackReorder, commitReorder)	types, actions/getFiles, actions/reorderFiles
5. Composants	components/file/FileHeader.tsx	Aucune
components/file/FileColumns.tsx (ajouter DragHandle)	types
components/file/FileForm.tsx	validation, types
components/file/FileDeleteDialog.tsx	actions/deleteFile
components/file/FileDialog.tsx	FileForm, actions/create/update
components/file/FilePage.tsx (ajouter onReorder & gestion DnD)	store, tous les composants ci-dessus
6. Page	app/files/page.tsx	actions/getFiles, FilePage


Résumé des modifications clés :

FileColumns : ajout de la colonne DragHandle en première position.

FilePage : passe rowKey="id" et onReorder={store.reorderFiles} à CrudTable.

mutations.ts : nouvelle fonction reorderFiles(userId, orderedIds) qui exécute une transaction Prisma pour mettre à jour les displayOrder.

actions/file/reorderFiles.ts : nouvelle Server Action appelée par le store.

fileStore.ts : ajout des méthodes reorderFiles, rollbackReorder, commitReorder et de la variable snapshot pour l’optimistic update.

queries.ts : tri obligatoire par displayOrder: 'asc'.

types.ts : ajout de displayOrder dans le DTO File.

createFile : le displayOrder est calculé automatiquement (max + 1) dans la mutation.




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

export const roadmapData: RoadmapItem[] = [
  // ============================================================
  // Phase 1 — Fondations
  // ============================================================
  {
    phase: "Phase 1 — Fondations",
    phaseNumber: 1,
    filePath: "features/workspace/workspace.types.ts",
    status: "✅ Fait",
    description: "Types DTO (Workspace, WorkspaceFormValues, WorkspaceFilters)",
  },
  {
    phase: "Phase 1 — Fondations",
    phaseNumber: 1,
    filePath: "lib/validation/workspace.ts",
    status: "✅ Fait",
    description: "Schémas Zod (Create, Update, Reorder)",
  },
  {
    phase: "Phase 1 — Fondations",
    phaseNumber: 1,
    filePath: "features/workspace/workspace.constants.ts",
    status: "✅ Fait",
    description: "Constantes (DEFAULT_VIEW, PAGE_SIZE, etc.)",
  },
  {
    phase: "Phase 1 — Fondations",
    phaseNumber: 1,
    filePath: "features/workspace/workspace.mapper.ts",
    status: "✅ Fait",
    description: "Mapper (toDto, toForm, toCreate, toUpdate)",
    dependencies: ["workspace.types.ts"],
  },

  // ============================================================
  // Phase 2 — Composants génériques UI
  // ============================================================
  {
    phase: "Phase 2 — Composants génériques UI",
    phaseNumber: 2,
    filePath: "components/crud/CrudActions.tsx",
    status: "✅ Fait",
    description: "Boutons d’action (Edit, Delete, Open, Duplicate)",
  },
  {
    phase: "Phase 2 — Composants génériques UI",
    phaseNumber: 2,
    filePath: "components/crud/CrudLoading.tsx",
    status: "✅ Fait",
    description: "Skeleton de chargement",
  },
  {
    phase: "Phase 2 — Composants génériques UI",
    phaseNumber: 2,
    filePath: "components/crud/CrudEmpty.tsx",
    status: "✅ Fait",
    description: "État vide (aucune donnée)",
  },
  {
    phase: "Phase 2 — Composants génériques UI",
    phaseNumber: 2,
    filePath: "components/crud/SearchInput.tsx",
    status: "✅ Fait",
    description: "Champ de recherche avec debounce (300ms)",
  },
  {
    phase: "Phase 2 — Composants génériques UI",
    phaseNumber: 2,
    filePath: "components/crud/ViewSelector.tsx",
    status: "✅ Fait",
    description: "Switch d’affichage (table/card/kanban)",
  },
  {
    phase: "Phase 2 — Composants génériques UI",
    phaseNumber: 2,
    filePath: "components/crud/DragHandle.tsx",
    status: "✅ Fait",
    description: "Poignée de glissement (dnd‑kit)",
    dependencies: ["dnd-kit"],
  },
  {
    phase: "Phase 2 — Composants génériques UI",
    phaseNumber: 2,
    filePath: "components/dialog/ConfirmDialog.tsx",
    status: "✅ Fait",
    description: "Dialogue de confirmation générique",
  },
  {
    phase: "Phase 2 — Composants génériques UI",
    phaseNumber: 2,
    filePath: "components/crud/CrudFormDialog.tsx",
    status: "✅ Fait",
    description: "Dialogue générique pour formulaire",
  },
  {
    phase: "Phase 2 — Composants génériques UI",
    phaseNumber: 2,
    filePath: "components/table/DataTable.tsx",
    status: "✅ Fait",
    description: "Moteur de rendu de tableau (TanStack Table)",
    dependencies: ["@tanstack/react-table"],
  },

  // ============================================================
  // Phase 3 — Composants génériques composites
  // ============================================================
  {
    phase: "Phase 3 — Composants génériques composites",
    phaseNumber: 3,
    filePath: "components/crud/CrudTable.tsx",
    status: "✅ Fait",
    description: "Tableau CRUD générique avec DnD optionnel",
    dependencies: [
      "DataTable",
      "CrudActions",
      "CrudLoading",
      "CrudEmpty",
      "dnd-kit",
    ],
  },
  {
    phase: "Phase 3 — Composants génériques composites",
    phaseNumber: 3,
    filePath: "components/crud/CrudToolbar.tsx",
    status: "✅ Fait",
    description: "Barre d’outils générique (recherche, création, vue, refresh)",
    dependencies: ["SearchInput", "ViewSelector"],
  },

  // ============================================================
  // Phase 4 — Couche serveur (Prisma)
  // ============================================================
  {
    phase: "Phase 4 — Couche serveur (Prisma)",
    phaseNumber: 4,
    filePath: "features/workspace/data/queries.ts",
    status: "✅ Fait",
    description:
      "Requêtes Prisma (lecture : getWorkspacesByUser, getWorkspaceById)",
    dependencies: ["Prisma Client"],
  },
  {
    phase: "Phase 4 — Couche serveur (Prisma)",
    phaseNumber: 4,
    filePath: "features/workspace/data/mutations.ts",
    status: "✅ Fait",
    description: "Mutations Prisma (create, update, delete, reorder)",
    dependencies: ["Prisma Client"],
  },

  // ============================================================
  // Phase 5 — Server Actions
  // ============================================================
  {
    phase: "Phase 5 — Server Actions",
    phaseNumber: 5,
    filePath: "actions/workspace/getWorkspaces.ts",
    status: "✅ Fait",
    description: "Récupérer la liste (SSR)",
    dependencies: ["queries.ts", "workspace.mapper.ts"],
  },
  {
    phase: "Phase 5 — Server Actions",
    phaseNumber: 5,
    filePath: "actions/workspace/createWorkspace.ts",
    status: "✅ Fait",
    description: "Créer un workspace",
    dependencies: [
      "mutations.ts",
      "workspace.mapper.ts",
      "validation/workspace.ts",
    ],
  },
  {
    phase: "Phase 5 — Server Actions",
    phaseNumber: 5,
    filePath: "actions/workspace/updateWorkspace.ts",
    status: "✅ Fait",
    description: "Modifier un workspace",
    dependencies: [
      "mutations.ts",
      "workspace.mapper.ts",
      "validation/workspace.ts",
    ],
  },
  {
    phase: "Phase 5 — Server Actions",
    phaseNumber: 5,
    filePath: "actions/workspace/deleteWorkspace.ts",
    status: "✅ Fait",
    description: "Supprimer un workspace",
    dependencies: ["mutations.ts"],
  },
  {
    phase: "Phase 5 — Server Actions",
    phaseNumber: 5,
    filePath: "actions/workspace/reorderWorkspaces.ts",
    status: "✅ Fait",
    description: "Réorganiser (drag & drop)",
    dependencies: ["mutations.ts", "validation/workspace.ts"],
  },

  // ============================================================
  // Phase 6 — Store
  // ============================================================
  {
    phase: "Phase 6 — Store",
    phaseNumber: 6,
    filePath: "stores/workspaceStore.ts",
    status: "✅ Fait",
    description: "État global Zustand (optimistic update, rollback, refresh)",
    dependencies: ["getWorkspaces.ts", "reorderWorkspaces.ts"],
  },

  // ============================================================
  // Phase 7 — Composants métier
  // ============================================================
  {
    phase: "Phase 7 — Composants métier",
    phaseNumber: 7,
    filePath: "components/workSpace/WorkspaceForm.tsx",
    status: "✅ Fait",
    description: "Formulaire (RHF + Zod + slugify)",
    dependencies: ["validation/workspace.ts", "slugify"],
  },
  {
    phase: "Phase 7 — Composants métier",
    phaseNumber: 7,
    filePath: "components/workSpace/WorkspaceColumns.tsx",
    status: "✅ Fait",
    description: "Définition des colonnes du tableau",
    dependencies: ["DragHandle", "Badge", "date-fns"],
  },
  {
    phase: "Phase 7 — Composants métier",
    phaseNumber: 7,
    filePath: "components/workSpace/WorkspaceHeader.tsx",
    status: "✅ Fait",
    description: "En‑tête informatif (titre + compteur)",
  },
  {
    phase: "Phase 7 — Composants métier",
    phaseNumber: 7,
    filePath: "components/workSpace/WorkspaceDialog.tsx",
    status: "✅ Fait",
    description: "Dialogue unique (création/édition)",
    dependencies: [
      "CrudFormDialog",
      "WorkspaceForm",
      "createWorkspaceAction",
      "updateWorkspaceAction",
      "workspace.mapper",
    ],
  },
  {
    phase: "Phase 7 — Composants métier",
    phaseNumber: 7,
    filePath: "components/workSpace/WorkspaceDeleteDialog.tsx",
    status: "✅ Fait",
    description: "Confirmation de suppression",
    dependencies: ["ConfirmDialog", "deleteWorkspaceAction"],
  },

  // ============================================================
  // Phase 8 — Orchestration finale
  // ============================================================
  {
    phase: "Phase 8 — Orchestration finale",
    phaseNumber: 8,
    filePath: "components/workSpace/WorkspacePage.tsx",
    status: "✅ Fait",
    description: "Conteneur principal (orchestrateur de tous les composants)",
    dependencies: ["tous les composants précédents", "workspaceStore"],
  },
  {
    phase: "Phase 8 — Orchestration finale",
    phaseNumber: 8,
    filePath: "app/workspaces/page.tsx",
    status: "✅ Fait",
    description: "Page SSR (point d’entrée)",
    dependencies: ["getWorkspaces", "WorkspacePage"],
    note: "Affiche également DevInfo et SampleWorkspace pour le développement",
  },
];
