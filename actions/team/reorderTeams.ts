//

/*
path: "actions/team/reorderTeams.ts",
    displayOrder: 14,
    role: "Persister le nouvel ordre (utilisé par le DnD ET par les flèches)",
    responsibilities: [
      "Vérifier l'authentification",
      "Appeler mutations.reorderTeams(workspaceId, orderedIds)",
      "revalidatePath(`/workspaces/${workspaceId}/teams`)",
    ],
    fonctionnement:
      "Server Action. Reçoit la liste COMPLÈTE des ids dans le nouvel ordre, pas juste l'élément déplacé — que le déclencheur soit un drag ou un clic sur une flèche.",
    useby: ["stores/teamStore.ts (commitReorder)"],
    props: ["workspaceId: string", "orderedIds: string[]"],
    imports: [
      "auth (existant)",
      "reorderTeams (features/team/data/mutations)",
      "revalidatePath",
    ],
    exports: ["reorderTeamsAction"],
    sideEffects: [],
    status: "to-dev",
    note: "Un seul point d'entrée de persistance pour DnD et flèches évite les incohérences : les deux UI construisent un tableau réordonné côté client puis appellent cette même action.",
    type: "action",
*/
// actions/team/reorderTeams.ts

"use server";

import { auth } from "@/lib/auth/auth";
import { headers } from "next/headers";
import { reorderTeams } from "@/features/team/data/mutations";
import { revalidatePath } from "next/cache";

/**
 * Server Action : Persiste le nouvel ordre des équipes.
 * Reçoit la liste COMPLÈTE des IDs dans le nouvel ordre, que la réorganisation
 * vienne d'un drag-and-drop ou d'un clic sur les flèches haut/bas.
 *
 * @param workspaceId - Identifiant du workspace
 * @param orderedIds - Liste des IDs dans l'ordre souhaité
 * @returns Promise<{ success: boolean; error?: string }>
 */
export async function reorderTeamsAction(
  workspaceId: string,
  orderedIds: string[],
) {
  // 1. Vérifier l'authentification
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  if (!session?.user) {
    return { success: false, error: "Unauthorized" };
  }

  // 2. Appeler la mutation (transaction)
  try {
    await reorderTeams(workspaceId, orderedIds);

    // 3. Revalider le chemin pour mettre à jour le cache
    revalidatePath(`/workspaces/${workspaceId}/teams`);

    return { success: true };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Une erreur est survenue",
    };
  }
}
