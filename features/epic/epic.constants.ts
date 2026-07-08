// features/epic/epic.constants.ts

import type { ViewType } from "@/components/crud/ViewSelector";

export const DEFAULT_VIEW: ViewType = "table";
export const DEFAULT_SORT = "displayOrder";

export const EPIC_STATUSES = [
  { value: "DRAFT", label: "Brouillon" },
  { value: "IN_PROGRESS", label: "En cours" },
  { value: "COMPLETED", label: "Terminé" },
  { value: "ARCHIVED", label: "Archivé" },
] as const;

export const EPIC_STATUS_COLORS = {
  DRAFT: "secondary",
  IN_PROGRESS: "default",
  COMPLETED: "success",
  ARCHIVED: "destructive",
} as const;
