//

/*

path: "actions/project/reorderProjects.ts",
    displayOrder: 14,
    role: "Persister le nouvel ordre (DnD et flèches)",
    responsibilities: [
      "Vérifier l'authentification",
      "Appeler mutations.reorderProjects(teamId, orderedIds)",
      "revalidatePath(`/workspaces/${workspaceId}/teams/${teamId}/projects`)",
    ],
    fonctionnement: "Server Action. Reçoit la liste COMPLÈTE des ids dans le nouvel ordre.",
    useby: ["stores/projectStore.ts (commitReorder)"],
    props: ["teamId: string", "workspaceId: string", "orderedIds: string[]"],
    imports: ["auth", "reorderProjects (mutation)", "revalidatePath"],
    exports: ["reorderProjectsAction"],
    sideEffects: [],
    status: "to-dev",
    note: "Un seul point d'entrée de persistance.",
    type: "action",
*/
// actions/project/reorderProjects.ts

"use server";

import { auth } from "@/lib/auth/auth";
import { headers } from "next/headers";
import { reorderProjects } from "@/features/project/data/mutations";
import { revalidatePath } from "next/cache";

/**
 * Server Action : Persiste le nouvel ordre des projets.
 * Reçoit la liste COMPLÈTE des IDs dans le nouvel ordre.
 *
 * @param teamId - Identifiant de l'équipe parente
 * @param workspaceId - Identifiant du workspace (pour revalidation)
 * @param orderedIds - Liste des IDs dans l'ordre souhaité
 * @returns Promise<{ success: boolean; error?: string }>
 */
export async function reorderProjectsAction(
  teamId: string,
  workspaceId: string,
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
    await reorderProjects(teamId, orderedIds);

    // 3. Revalider le chemin pour mettre à jour le cache
    revalidatePath(`/workspaces/${workspaceId}/teams/${teamId}/projects`);

    return { success: true };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Une erreur est survenue",
    };
  }
}
