//

/*
 path: "actions/user-story/updateUserStory.ts",
    displayOrder: 15,
    role: "Modifier une user story",
    responsibilities: [
      "Vérifier l'authentification",
      "Valider avec UpdateUserStorySchema",
      "Appeler mutations.updateUserStory",
      "revalidatePath",
    ],
    fonctionnement: "Server Action.",
    useby: ["features/user-story/components/UserStoryDialog.tsx (mode='edit')"],
    props: [
      "id: string",
      "projectId: string",
      "workspaceId: string",
      "teamId: string",
      "data: unknown",
    ],
    imports: [
      "auth",
      "UpdateUserStorySchema",
      "updateUserStory (mutation)",
      "revalidatePath",
    ],
    exports: ["updateUserStoryAction"],
    sideEffects: [],
    status: "to-dev",
    type: "action",
*/
"use server";

import { auth } from "@/lib/auth/auth";
import { headers } from "next/headers";
import { UpdateUserStorySchema } from "@/lib/validation/user-story";
import { updateUserStory } from "@/features/user-story/data/mutations";
import { revalidatePath } from "next/cache";

interface UpdateUserStoryActionProps {
  id: string;
  projectId: string;
  workspaceId: string;
  teamId: string;
  data: unknown;
}

interface UpdateUserStoryActionResult {
  success: boolean;
  error?: string;
}

/**
 * Server Action : Met à jour une user story existante.
 * Vérifie l'authentification, valide les données partielles,
 * appelle la mutation et revalide le cache.
 */
export async function updateUserStoryAction({
  id,
  projectId,
  workspaceId,
  teamId,
  data,
}: UpdateUserStoryActionProps): Promise<UpdateUserStoryActionResult> {
  // 1. Vérifier l'authentification
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  if (!session?.user) {
    return { success: false, error: "Non authentifié" };
  }

  // 2. Valider les données avec Zod (partiel)
  const parsed = UpdateUserStorySchema.safeParse(data);
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message || "Données invalides",
    };
  }

  // 3. Appeler la mutation
  try {
    await updateUserStory(id, projectId, parsed.data);

    // 4. Revalider les chemins
    revalidatePath(
      `/workspaces/${workspaceId}/teams/${teamId}/projects/${projectId}/user-stories`,
    );
    // On pourrait aussi revalider le chemin de l'epic si on connaît l'epicId,
    // mais on ne l'a pas ici. On peut revalider un pattern générique.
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
