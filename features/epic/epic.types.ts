// features/epic/epic.types.ts

/**
 * Statut d'un epic.
 * Correspond à l'enum Prisma EpicStatus (à adapter selon votre schéma).
 */
export type EpicStatus = "DRAFT" | "IN_PROGRESS" | "COMPLETED" | "ARCHIVED";

/**
 * DTO Epic – représentation métier d'un epic.
 */
export interface Epic {
  id: string;
  name: string;
  displayOrder: number;
  description?: string;
  slug: string;
  status: EpicStatus;
  projectId: string;
  creatorId: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Valeurs du formulaire de création / édition d'un epic.
 */
export interface EpicFormValues {
  name: string;
  description?: string;
  slug: string;
  status: EpicStatus;
  isActive: boolean;
}

/**
 * Filtres pour la liste des epics.
 */
export interface EpicFilters {
  search?: string;
  status?: EpicStatus | "all";
  projectId?: string;
  limit?: number;
  page?: number;
}
