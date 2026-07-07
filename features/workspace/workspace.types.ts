//@/features/workspace/workspace.types.ts

import type { CreateWorkspaceSchemaType } from "@/lib/validation/workspace";

/**
 * Typage métier du module Workspace.
 * Interfaces TypeScript pures, sans dépendance à Prisma (découplage voulu).
 * Le mapping Prisma -> DTO se fait exclusivement dans workspace.mapper.ts.
 */

// ============================================================
// DTO exposé au front (résultat de workspace.mapper.toDto)
// ============================================================
export interface Workspace {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  logo?: string | null;
  isActive: boolean;
  displayOrder: number;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

// ============================================================
// Valeurs du formulaire (create/edit) — WorkspaceForm + Zod
// ============================================================
// Alias direct du type inféré par Zod : une seule source de vérité,
// aucune divergence structurelle possible avec zodResolver/handleSubmit.
export type WorkspaceFormValues = CreateWorkspaceSchemaType;
// Note : displayOrder n'apparaît jamais dans le formulaire.
// Il est géré uniquement par le drag & drop (reorderWorkspaces),
// jamais par create/update.

// ============================================================
// Filtres / état local de la toolbar (recherche, vue)
// ============================================================
export interface WorkspaceFilters {
  search?: string;
  view?: "table" | "card";
}

// ============================================================
// Payloads envoyés aux Server Actions
// ============================================================
export type CreateWorkspaceInput = WorkspaceFormValues;

export type UpdateWorkspaceInput = Partial<WorkspaceFormValues>;

export interface ReorderWorkspacesInput {
  orderedIds: string[];
}
