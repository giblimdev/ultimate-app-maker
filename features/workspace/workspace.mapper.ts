// features/workspace/workspace.mapper.ts

/*
path: "features/workspace/workspace.mapper.ts",
    displayOrder: 18,
    role: "Transformation de données",
    responsibilities: [
      "toDto(prismaWorkspace): Workspace — Prisma -> UI",
      "toForm(workspace): WorkspaceFormValues — Workspace -> valeurs par défaut du formulaire",
      "fromForm(values): CreateWorkspaceInput — formulaire -> input Prisma",
    ],
    fonctionnement:
      "Fonctions de mapping pures pour découpler le modèle Prisma du DTO exposé au front.",
    useby: [
      "actions/workspace/getWorkspaces.ts",
      "features/workspace/components/WorkspaceDialog.tsx",
    ],
    props: ["Aucune"],
    imports: [
      "Workspace (prisma type)",
      "Workspace, WorkspaceFormValues (DTO types)",
    ],
    sideEffects: [],
    status: "a_creer",
    type: "validation", 
*/
// features/workspace/workspace.mapper.ts

// features/workspace/workspace.mapper.ts

import type { Workspace as PrismaWorkspace } from "@/lib/generated/prisma/client";
import type { Workspace, WorkspaceFormValues } from "./workspace.types";
import type {
  CreateWorkspaceData,
  UpdateWorkspaceData,
} from "./data/mutations";

/**
 * Mapper du module Workspace.
 * Fonctions pures de transformation entre les couches :
 * - Prisma (base de données) ↔ DTO (front)
 * - DTO ↔ formulaire (valeurs par défaut)
 * - formulaire → données Prisma (création / mise à jour)
 */

export const workspaceMapper = {
  /**
   * Transforme un workspace Prisma en DTO exposé au front.
   */
  toDto(prisma: PrismaWorkspace): Workspace {
    return {
      id: prisma.id,
      name: prisma.name,
      slug: prisma.slug,
      description: prisma.description ?? null,
      logo: prisma.logo ?? null,
      isActive: prisma.isActive,
      displayOrder: prisma.displayOrder,
      userId: prisma.userId,
      createdAt: prisma.createdAt.toISOString(),
      updatedAt: prisma.updatedAt.toISOString(),
    };
  },

  /**
   * Prépare les valeurs par défaut du formulaire depuis un DTO Workspace.
   */
  toForm(workspace: Workspace): WorkspaceFormValues {
    return {
      name: workspace.name,
      slug: workspace.slug,
      description: workspace.description ?? undefined,
      logo: workspace.logo ?? undefined,
      isActive: workspace.isActive,
    };
  },

  /**
   * Transforme les données du formulaire en objet partiel Prisma.
   * @deprecated Utilisez toCreate ou toUpdate à la place.
   */
  fromForm(values: WorkspaceFormValues): Partial<PrismaWorkspace> {
    const result: Partial<PrismaWorkspace> = {
      name: values.name,
      slug: values.slug,
      isActive: values.isActive,
    };
    if (values.description !== undefined) {
      result.description = values.description ?? null;
    }
    if (values.logo !== undefined) {
      result.logo = values.logo ?? null;
    }
    return result;
  },

  /**
   * Transforme les valeurs du formulaire en données de création (tous les champs requis).
   */
  toCreate(values: WorkspaceFormValues): CreateWorkspaceData {
    return {
      name: values.name,
      slug: values.slug,
      description: values.description ?? null,
      logo: values.logo ?? null,
      isActive: values.isActive,
    };
  },

  /**
   * Transforme les valeurs du formulaire en données de mise à jour (partiel).
   */
  toUpdate(values: WorkspaceFormValues): UpdateWorkspaceData {
    const result: UpdateWorkspaceData = {};
    if (values.name !== undefined) result.name = values.name;
    if (values.slug !== undefined) result.slug = values.slug;
    if (values.description !== undefined)
      result.description = values.description ?? null;
    if (values.logo !== undefined) result.logo = values.logo ?? null;
    if (values.isActive !== undefined) result.isActive = values.isActive;
    return result;
  },
};
