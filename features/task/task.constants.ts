//

/*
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
*/
// features/task/task.constants.ts
import type { TaskStatus, Priority } from "@/lib/generated/prisma/client";

// Constantes générales
export const DEFAULT_VIEW = "table" as const;
export const DEFAULT_SORT = "displayOrder" as const;
export const PAGE_SIZE = 20;

// Options pour les statuts (à utiliser dans les sélecteurs)
export const TASK_STATUS_OPTIONS: { label: string; value: TaskStatus }[] = [
  { label: "À faire", value: "TODO" },
  { label: "En cours", value: "IN_PROGRESS" },
  { label: "En révision", value: "REVIEW" },
  { label: "Terminé", value: "DONE" },
];

// Options pour les priorités
export const PRIORITY_OPTIONS: { label: string; value: Priority }[] = [
  { label: "Faible", value: "LOW" },
  { label: "Moyenne", value: "MEDIUM" },
  { label: "Haute", value: "HIGH" },
  { label: "Critique", value: "CRITICAL" },
];

// Autres constantes utiles
export const TASK_STATUS_COLORS: Record<TaskStatus, string> = {
  TODO: "bg-gray-200 text-gray-800",
  IN_PROGRESS: "bg-blue-200 text-blue-800",
  REVIEW: "bg-yellow-200 text-yellow-800",
  DONE: "bg-green-200 text-green-800",
};

export const PRIORITY_COLORS: Record<Priority, string> = {
  LOW: "bg-gray-100 text-gray-600",
  MEDIUM: "bg-blue-100 text-blue-600",
  HIGH: "bg-orange-100 text-orange-600",
  CRITICAL: "bg-red-100 text-red-600",
};

// Mapping des statuts vers des icônes (optionnel)
// export const TASK_STATUS_ICONS: Record<TaskStatus, IconType> = { ... };

// Constante pour le tri par défaut (champ et direction)
export const DEFAULT_SORT_ORDER = {
  field: "displayOrder" as const,
  direction: "asc" as const,
};
