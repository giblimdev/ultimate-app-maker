//

/*
{
    path: "actions/persona/deletePersona.ts",
    displayOrder: 13,
    role: "Supprimer un persona",
    responsibilities: [
      "Vérifier l'authentification",
      "Appeler mutations.deletePersona",
      "revalidatePath(`/workspaces/${workspaceId}/teams/${teamId}/projects/${projectId}/personas`)",
    ],
    fonctionnement: "Server Action.",
    useby: ["features/persona/components/PersonaDeleteDialog.tsx"],
    props: [
      "id: string",
      "projectId: string",
      "teamId: string",
      "workspaceId: string",
    ],
    imports: ["auth", "deletePersona (mutation)", "revalidatePath"],
    exports: ["deletePersonaAction"],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "action",
  },

*/
"use server";

import { auth } from "@/lib/auth/auth";
import { headers } from "next/headers";
import { deletePersona } from "@/features/persona/data/mutations";
import { revalidatePath } from "next/cache";

interface DeletePersonaActionProps {
  id: string;
  projectId: string;
  teamId: string;
  workspaceId: string;
}

interface DeletePersonaActionResult {
  success: boolean;
  error?: string;
}

/**
 * Server Action : Supprime un persona.
 * Vérifie l'authentification, appelle la mutation,
 * revalide le cache et retourne le résultat.
 *
 * @param id - Identifiant du persona à supprimer
 * @param projectId - Identifiant du projet parent
 * @param teamId - Identifiant de l'équipe (pour revalidation)
 * @param workspaceId - Identifiant du workspace (pour revalidation)
 * @returns Promise<DeletePersonaActionResult>
 */
export async function deletePersonaAction({
  id,
  projectId,
  teamId,
  workspaceId,
}: DeletePersonaActionProps): Promise<DeletePersonaActionResult> {
  // 1. Vérifier l'authentification
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  if (!session?.user) {
    return { success: false, error: "Non authentifié" };
  }

  // 2. Appeler la mutation
  try {
    await deletePersona(id, projectId);

    // 3. Revalider le chemin complet pour mettre à jour le cache
    revalidatePath(
      `/workspaces/${workspaceId}/teams/${teamId}/projects/${projectId}/personas`,
    );

    return { success: true };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Une erreur est survenue",
    };
  }
}
