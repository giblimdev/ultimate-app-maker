//

/*
path: "actions/project/deleteProject.ts",
    displayOrder: 13,
    role: "Supprimer un projet",
    responsibilities: [
      "Vérifier l'authentification",
      "Appeler mutations.deleteProject",
      "revalidatePath(`/workspaces/${workspaceId}/teams/${teamId}/projects`)",
    ],
    fonctionnement: "Server Action.",
    useby: ["features/project/components/ProjectDeleteDialog.tsx"],
    props: ["id: string", "teamId: string", "workspaceId: string"],
    imports: ["auth", "deleteProject (mutation)", "revalidatePath"],
    exports: ["deleteProjectAction"],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "action",

 */
// actions/project/deleteProject.ts

"use server";

import { auth } from "@/lib/auth/auth";
import { headers } from "next/headers";
import { deleteProject } from "@/features/project/data/mutations";
import { revalidatePath } from "next/cache";

/**
 * Server Action : Supprime un projet.
 * Vérifie l'authentification, appelle la mutation, revalide le cache.
 *
 * @param id - Identifiant du projet à supprimer
 * @param teamId - Identifiant de l'équipe parente
 * @param workspaceId - Identifiant du workspace (pour revalidation)
 * @returns Promise<{ success: boolean; error?: string }>
 */
export async function deleteProjectAction(
  id: string,
  teamId: string,
  workspaceId: string,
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
    await deleteProject(id, teamId);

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
