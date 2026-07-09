//

/*



 */
"use server";

import { auth } from "@/lib/auth/auth";
import { headers } from "next/headers";
import { reorderUserStories } from "@/features/user-story/data/mutations";
import { revalidatePath } from "next/cache";

interface ReorderUserStoriesActionProps {
  projectId: string;
  workspaceId: string;
  teamId: string;
  orderedIds: string[];
}

interface ReorderUserStoriesActionResult {
  success: boolean;
  error?: string;
}

/**
 * Server Action : Persiste le nouvel ordre des user stories (DnD et flèches).
 * Reçoit la liste COMPLÈTE des ids dans le nouvel ordre.
 */
export async function reorderUserStoriesAction({
  projectId,
  workspaceId,
  teamId,
  orderedIds,
}: ReorderUserStoriesActionProps): Promise<ReorderUserStoriesActionResult> {
  // 1. Vérifier l'authentification
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  if (!session?.user) {
    return { success: false, error: "Non authentifié" };
  }

  // 2. Valider que la liste n'est pas vide
  if (!orderedIds || orderedIds.length === 0) {
    return { success: false, error: "La liste des ids est vide" };
  }

  // 3. Appeler la mutation
  try {
    await reorderUserStories(projectId, orderedIds);

    // 4. Revalider les chemins
    revalidatePath(
      `/workspaces/${workspaceId}/teams/${teamId}/projects/${projectId}/user-stories`,
    );
    revalidatePath(
      `/workspaces/${workspaceId}/teams/${teamId}/projects/${projectId}/epics/*/user-stories`,
    );

    return { success: true };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Une erreur est survenue",
    };
  }
}
