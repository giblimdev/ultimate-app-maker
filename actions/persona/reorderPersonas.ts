//

/*
path: "actions/persona/reorderPersonas.ts",
    displayOrder: 14,
    role: "Persister le nouvel ordre (DnD et flèches)",
    responsibilities: [
      "Vérifier l'authentification",
      "Appeler mutations.reorderPersonas(projectId, orderedIds)",
      "revalidatePath(`/workspaces/${workspaceId}/teams/${teamId}/projects/${projectId}/personas`)",
    ],
    fonctionnement:
      "Server Action. Reçoit la liste COMPLÈTE des ids dans le nouvel ordre.",
    useby: ["stores/personaStore.ts (commitReorder)"],
    props: [
      "projectId: string",
      "teamId: string",
      "workspaceId: string",
      "orderedIds: string[]",
    ],
    imports: ["auth", "reorderPersonas (mutation)", "revalidatePath"],
    exports: ["reorderPersonasAction"],
    sideEffects: [],
    status: "to-dev",
    note: "Un seul point d'entrée de persistance.",
    type: "action",
*/

"use server";

import { auth } from "@/lib/auth/auth";
import { headers } from "next/headers";
import { reorderPersonas } from "@/features/persona/data/mutations";
import { revalidatePath } from "next/cache";

interface ReorderPersonasActionProps {
  projectId: string;
  teamId: string;
  workspaceId: string;
  orderedIds: string[];
}

interface ReorderPersonasActionResult {
  success: boolean;
  error?: string;
}

/**
 * Server Action : Persiste le nouvel ordre des personas (DnD et flèches).
 * Reçoit la liste COMPLÈTE des ids dans le nouvel ordre.
 * Vérifie l'authentification, appelle la mutation, revalide le cache.
 *
 * @param projectId - Identifiant du projet parent
 * @param teamId - Identifiant de l'équipe (pour revalidation)
 * @param workspaceId - Identifiant du workspace (pour revalidation)
 * @param orderedIds - Liste complète des ids dans le nouvel ordre
 * @returns Promise<ReorderPersonasActionResult>
 */
export async function reorderPersonasAction({
  projectId,
  teamId,
  workspaceId,
  orderedIds,
}: ReorderPersonasActionProps): Promise<ReorderPersonasActionResult> {
  // 1. Vérifier l'authentification
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  if (!session?.user) {
    return { success: false, error: "Non authentifié" };
  }

  // 2. Valider que la liste n'est pas vide (optionnel)
  if (!orderedIds || orderedIds.length === 0) {
    return { success: false, error: "La liste des ids est vide" };
  }

  // 3. Appeler la mutation
  try {
    await reorderPersonas(projectId, orderedIds);

    // 4. Revalider le chemin complet pour mettre à jour le cache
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
