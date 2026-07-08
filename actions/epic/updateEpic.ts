// actions/epic/updateEpic.ts

"use server";

import { auth } from "@/lib/auth/auth";
import { headers } from "next/headers";
import { UpdateEpicSchema } from "@/lib/validation/epic";
import { updateEpic } from "@/features/epic/data/mutations";
import { epicMapper } from "@/features/epic/epic.mapper";
import { revalidatePath } from "next/cache";

/**
 * Server Action : Met à jour un epic existant.
 * Vérifie l'authentification, valide les données, appelle la mutation,
 * revalide le cache et retourne le résultat.
 *
 * @param id - Identifiant de l'epic à modifier
 * @param projectId - Identifiant du projet parent
 * @param workspaceId - Identifiant du workspace (pour revalidation)
 * @param teamId - Identifiant de l'équipe (pour revalidation)
 * @param data - Données du formulaire (non typées, seront validées par Zod)
 * @returns Promise<{ success: boolean; data?: Epic; error?: string }>
 */
export async function updateEpicAction(
  id: string,
  projectId: string,
  workspaceId: string,
  teamId: string,
  data: unknown,
) {
  // 1. Vérifier l'authentification
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  if (!session?.user) {
    return { success: false, error: "Non authentifié" };
  }

  // 2. Valider les données avec Zod (tous les champs optionnels)
  const parsed = UpdateEpicSchema.safeParse(data);
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message || "Données invalides",
    };
  }

  // 3. Appeler la mutation
  try {
    const epic = await updateEpic(id, projectId, parsed.data);

    // 4. Revalider le chemin pour mettre à jour le cache
    revalidatePath(
      `/workspaces/${workspaceId}/teams/${teamId}/projects/${projectId}/epics`,
    );

    // 5. Retourner le résultat mappé
    return { success: true, data: epicMapper.toDto(epic) };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Une erreur est survenue",
    };
  }
}
