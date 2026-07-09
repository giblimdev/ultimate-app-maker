//

/*

*/
"use server";

import { auth } from "@/lib/auth/auth";
import { headers } from "next/headers";
import { deleteUserStory } from "@/features/user-story/data/mutations";
import { revalidatePath } from "next/cache";

interface DeleteUserStoryActionProps {
  id: string;
  projectId: string;
  workspaceId: string;
  teamId: string;
}

interface DeleteUserStoryActionResult {
  success: boolean;
  error?: string;
}

/**
 * Server Action : Supprime une user story.
 * Vérifie l'authentification, appelle la mutation et revalide le cache.
 */
export async function deleteUserStoryAction({
  id,
  projectId,
  workspaceId,
  teamId,
}: DeleteUserStoryActionProps): Promise<DeleteUserStoryActionResult> {
  // 1. Vérifier l'authentification
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  if (!session?.user) {
    return { success: false, error: "Non authentifié" };
  }

  // 2. Appeler la mutation
  try {
    await deleteUserStory(id, projectId);

    // 3. Revalider les chemins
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
