// actions/epic/deleteEpic.ts

"use server";

import { auth } from "@/lib/auth/auth";
import { headers } from "next/headers";
import { deleteEpic } from "@/features/epic/data/mutations";
import { revalidatePath } from "next/cache";

/**
 * Server Action : Supprime un epic.
 * Vérifie l'authentification, appelle la mutation, revalide le cache.
 *
 * @param id - Identifiant de l'epic à supprimer
 * @param projectId - Identifiant du projet parent
 * @param workspaceId - Identifiant du workspace (pour revalidation)
 * @param teamId - Identifiant de l'équipe (pour revalidation)
 * @returns Promise<{ success: boolean; error?: string }>
 */
export async function deleteEpicAction(
  id: string,
  projectId: string,
  workspaceId: string,
  teamId: string,
) {
  // 1. Vérifier l'authentification
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  if (!session?.user) {
    return { success: false, error: "Non authentifié" };
  }

  // 2. Appeler la mutation
  try {
    await deleteEpic(id, projectId);

    // 3. Revalider le chemin pour mettre à jour le cache
    revalidatePath(
      `/workspaces/${workspaceId}/teams/${teamId}/projects/${projectId}/epics`,
    );

    return { success: true };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Une erreur est survenue",
    };
  }
}
