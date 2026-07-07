//

/*
path: "actions/workspace/createWorkspace.ts",
    displayOrder: 11,
    role: "Créer un workspace",
    responsibilities: [
      "Vérifier l'authentification",
      "Valider les données avec CreateWorkspaceSchema (Zod)",
      "Appeler mutations.createWorkspace",
      "revalidatePath('/workspaces')",
    ],
    fonctionnement:
      "Server Action. Reçoit un objet WorkspaceFormValues déjà validé côté form (RHF+Zod), revalide côté serveur avec le même schéma. Retourne { success: boolean; data?: Workspace; error?: string }.",
    useby: [
      "features/workspace/components/WorkspaceDialog.tsx (mode='create')",
    ],
    props: ["data: WorkspaceFormValues"],
    imports: [
      "auth",
      "CreateWorkspaceSchema",
      "createWorkspace (mutation)",
      "revalidatePath",
    ],
    sideEffects: [],
    status: "a_creer",
    note: "Format de retour { success, data?, error? } à confirmer/uniformiser sur les 4 actions du module.",
    type: "action",
*/
// actions/workspace/createWorkspace.ts

"use server";

import { auth } from "@/lib/auth/auth";
import { headers } from "next/headers";
import prisma from "@/lib/prisma";
import { CreateWorkspaceSchema } from "@/lib/validation/workspace";
import { workspaceMapper } from "@/features/workspace/workspace.mapper";
import { revalidatePath } from "next/cache";
import { slugify } from "@/lib/utils/slugify";
import type { Workspace } from "@/features/workspace/workspace.types";

export async function createWorkspaceAction(
  data: unknown,
): Promise<{ success: boolean; data?: Workspace; error?: string }> {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session?.user?.id) {
    return { success: false, error: "Non authentifié" };
  }

  const parsed = CreateWorkspaceSchema.safeParse(data);
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message || "Données invalides",
    };
  }

  try {
    // Transaction : création du workspace + équipe par défaut
    const result = await prisma.$transaction(async (tx) => {
      // 1. Créer le workspace
      const prismaData = workspaceMapper.toCreate(parsed.data);
      const createdWorkspace = await tx.workspace.create({
        data: {
          ...prismaData,
          userId: session.user.id,
        },
      });

      // 2. Créer l'équipe par défaut
      const defaultTeamName = "Générale";
      const defaultTeamSlug = slugify(defaultTeamName);

      // Vérifier l'unicité du slug dans le workspace (si besoin)
      const existing = await tx.team.findUnique({
        where: {
          workspaceId_slug: {
            workspaceId: createdWorkspace.id,
            slug: defaultTeamSlug,
          },
        },
      });

      // Si le slug existe déjà, on ajoute un suffixe aléatoire pour éviter les conflits
      const finalSlug = existing
        ? `${defaultTeamSlug}-${Date.now().toString(36)}`
        : defaultTeamSlug;

      await tx.team.create({
        data: {
          name: defaultTeamName,
          slug: finalSlug,
          description: "Équipe par défaut du workspace",
          isActive: true,
          workspaceId: createdWorkspace.id,
          creatorId: session.user.id,
          displayOrder: 0,
        },
      });

      return createdWorkspace;
    });

    revalidatePath("/workspaces");
    const dto = workspaceMapper.toDto(result);
    return { success: true, data: dto };
  } catch (error) {
    console.error("Erreur createWorkspace:", error);
    return { success: false, error: "Erreur lors de la création" };
  }
}
