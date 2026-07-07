// features/team/team.types.ts

export interface Team {
  id: string;
  name: string;
  slug: string;
  description?: string;
  logo?: string;
  color?: string;
  icon?: string;
  parentId?: string | null; // ✅ autorise null (comme en base)
  displayOrder: number;
  workspaceId: string;
  creatorId: string;
  isActive: boolean;
  isSystem: boolean;
  createdAt: Date;
  updatedAt: Date;
  // Champs calculés
  membersCount?: number;
}

export interface TeamFormValues {
  name: string;
  description?: string;
  logo?: string;
  color?: string;
  icon?: string;
  parentId?: string | null; // ✅ autorise null
  isActive?: boolean; // optionnel pour mise à jour
}

export interface TeamFilters {
  search?: string;
  status?: "active" | "archived" | "all";
  workspaceId?: string;
  limit?: number;
  page?: number;
}
