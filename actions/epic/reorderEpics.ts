// actions/epic/reorderEpics.ts

"use server";

import { auth } from "@/lib/auth/auth";
import { headers } from "next/headers";
import { reorderEpics } from "@/features/epic/data/mutations";
import { revalidatePath } from "next/cache";

/**
 * Server Action : Persiste le nouvel ordre des epics.
 * Reçoit la liste COMPLÈTE des IDs dans le nouvel ordre, que la réorganisation
 * vienne d'un drag-and-drop ou d'un clic sur les flèches haut/bas.
 *
 * @param projectId - Identifiant du projet parent
 * @param workspaceId - Identifiant du workspace (pour revalidation)
 * @param teamId - Identifiant de l'équipe (pour revalidation)
 * @param orderedIds - Liste des IDs dans l'ordre souhaité
 * @returns Promise<{ success: boolean; error?: string }>
 */
export async function reorderEpicsAction(
  projectId: string,
  workspaceId: string,
  teamId: string,
  orderedIds: string[],
) {
  // 1. Vérifier l'authentification
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  if (!session?.user) {
    return { success: false, error: "Non authentifié" };
  }

  // 2. Appeler la mutation (transaction)
  try {
    await reorderEpics(projectId, orderedIds);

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
