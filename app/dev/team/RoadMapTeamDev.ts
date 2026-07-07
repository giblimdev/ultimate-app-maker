// features/team/RoadMapTeamDev.ts

import { teamFiles } from "./devTeamInfoData";

export type RoadMapStep = {
  id: string;
  title: string;
  description: string;
  files: string[]; // chemins des fichiers concernés
  dependsOn?: string[]; // ids des étapes précédentes nécessaires
  estimatedTime?: string; // optionnel
  isReused?: boolean; // true si tous les fichiers de l'étape sont réutilisés
};

export const roadMapSteps: RoadMapStep[] = [
  // ============================================================
  // FICHIERS À DÉVELOPPER (19 fichiers)
  // ============================================================
  {
    id: "step-1-types",
    title: "1. Types, Validation, Mapper, Constantes",
    description:
      "Définir les types métier, les schémas Zod, le mapper et les constantes.",
    files: [
      "features/team/team.types.ts",
      "lib/validation/team.ts",
      "features/team/team.mapper.ts",
      "features/team/team.constants.ts",
    ],
    dependsOn: [],
    estimatedTime: "30 min",
    isReused: false,
  },
  {
    id: "step-2-data",
    title: "2. Couche Data (queries & mutations)",
    description: "Fonctions Prisma pures pour la lecture et l'écriture.",
    files: ["features/team/data/queries.ts", "features/team/data/mutations.ts"],
    dependsOn: ["step-1-types"],
    estimatedTime: "45 min",
    isReused: false,
  },
  {
    id: "step-3-actions",
    title: "3. Server Actions",
    description:
      "Wrappers autour de la couche data avec auth(), validation Zod et revalidatePath.",
    files: [
      "actions/team/getTeams.ts",
      "actions/team/createTeam.ts",
      "actions/team/updateTeam.ts",
      "actions/team/deleteTeam.ts",
      "actions/team/reorderTeams.ts",
    ],
    dependsOn: ["step-1-types", "step-2-data"],
    estimatedTime: "1h",
    isReused: false,
  },
  {
    id: "step-4-store",
    title: "4. Store Zustand",
    description:
      "Gestion d'état local pour la liste des équipes, avec optimistic update et rollback.",
    files: ["stores/teamStore.ts"],
    dependsOn: ["step-3-actions"],
    estimatedTime: "30 min",
    isReused: false,
  },
  {
    id: "step-5-components",
    title: "5. Composants métier (sauf TeamPage)",
    description: "Composants UI spécifiques au module Team.",
    files: [
      "features/team/components/TeamHeader.tsx",
      "features/team/components/TeamColumns.tsx",
      "features/team/components/TeamForm.tsx",
      "features/team/components/TeamDialog.tsx",
      "features/team/components/TeamDeleteDialog.tsx",
    ],
    dependsOn: ["step-1-types"],
    estimatedTime: "1h30",
    isReused: false,
  },
  {
    id: "step-6-page",
    title: "6. Page Next.js et TeamPage orchestrateur",
    description: "Page SSR et composant orchestrateur qui assemble tout.",
    files: [
      "app/workspaces/[workspaceId]/teams/page.tsx",
      "features/team/components/TeamPage.tsx",
    ],
    dependsOn: ["step-4-store", "step-5-components"],
    estimatedTime: "1h",
    isReused: false,
  },

  // ============================================================
  // FICHIERS RÉUTILISÉS (15 fichiers déjà existants)
  // ============================================================
  {
    id: "step-7-generics",
    title: "7. Composants génériques (réutilisés)",
    description:
      "Ces composants sont déjà développés et réutilisés par le module Team.",
    files: [
      "components/crud/CrudToolbar.tsx",
      "components/crud/CrudTable.tsx",
      "components/crud/CrudActions.tsx",
      "components/crud/CrudFormDialog.tsx",
      "components/crud/DragHandle.tsx",
      "components/crud/SearchInput.tsx",
      "components/crud/ViewSelector.tsx",
      "components/crud/CrudLoading.tsx",
      "components/crud/CrudEmpty.tsx",
      "components/dialog/ConfirmDialog.tsx",
      "components/table/DataTable.tsx",
    ],
    dependsOn: [],
    estimatedTime: "0 min",
    isReused: true,
  },
  {
    id: "step-8-utils",
    title: "8. Utilitaires (réutilisés)",
    description:
      "Fichiers d'infrastructure déjà existants (Prisma, Auth, helpers).",
    files: [
      "lib/utils/slugify.ts",
      "lib/prisma.ts",
      "lib/auth/auth.ts",
      "lib/validation/workspace.ts",
    ],
    dependsOn: [],
    estimatedTime: "0 min",
    isReused: true,
  },
];

// Utilitaire pour récupérer le statut d'un fichier depuis teamFiles
export function getFileStatus(path: string): string {
  const found = teamFiles.find((f) => f.path === path);
  return found?.status || "unknown";
}

// Calcul du nombre total de fichiers, des fichiers faits, etc.
export function getRoadMapProgress(): {
  total: number;
  done: number;
  inProgress: number;
  todo: number;
  totalAll: number;
  doneAll: number;
} {
  const allFiles = teamFiles.filter(
    (f) => f.type !== "generic" && f.type !== "util",
  );
  const total = allFiles.length;
  const done = allFiles.filter((f) => f.status === "done").length;
  const inProgress = allFiles.filter((f) => f.status === "dev").length;
  const todo = allFiles.filter((f) => f.status === "to-dev").length;

  // Tous les fichiers (y compris génériques et utils)
  const allFilesTotal = teamFiles.length;
  const allDone = teamFiles.filter((f) => f.status === "done").length;

  return {
    total,
    done,
    inProgress,
    todo,
    totalAll: allFilesTotal,
    doneAll: allDone,
  };
}
/*
Étape 0 — Vérifier l'existant (status: "done")
Avant de coder quoi que ce soit, confirme que ces fichiers compilent et fonctionnent tels quels — ils seront réutilisés tels quels par le module Team :

lib/prisma.ts
lib/auth/auth.ts
components/crud/CrudToolbar.tsx
components/crud/CrudFormDialog.tsx
components/crud/SearchInput.tsx
components/crud/ViewSelector.tsx
components/crud/CrudLoading.tsx
components/crud/CrudEmpty.tsx
components/dialog/ConfirmDialog.tsx
components/table/DataTable.tsx
lib/utils/slugify.ts

 

features/team/team.types.ts (aucune dépendance)
lib/validation/team.ts (dépend des types pour cohérence, pas d'import direct)
features/team/team.mapper.ts (dépend de team.types + Prisma Team)
features/team/team.constants.ts (indépendant, peut être fait n'importe quand)

Étape 3 — Couche data

features/team/data/queries.ts
features/team/data/mutations.ts (attention à assertNoCycle)

Étape 4 — Server Actions

actions/team/getTeams.ts
actions/team/createTeam.ts
actions/team/updateTeam.ts
actions/team/deleteTeam.ts
actions/team/reorderTeams.ts

Étape 5 — Store

stores/teamStore.ts (dépend des actions ci-dessus)

Étape 6 — Composants UI (du plus simple au plus complexe)

components//tea/TeamHeader.tsx
components/team/TeamColumns.tsx
components/team/TeamForm.tsx
components/team/TeamDialog.tsx
components/team/TeamDeleteDialog.tsx
components/team/TeamPage.tsx (orchestrateur final, dépend de tout le reste)

Étape 7 — Page Next.js

app/workspaces/[workspaceId]/teams/page.tsx


*/
