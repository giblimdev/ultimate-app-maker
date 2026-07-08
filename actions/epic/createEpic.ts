// actions/epic/createEpic.ts

"use server";

import { auth } from "@/lib/auth/auth";
import { headers } from "next/headers";
import { CreateEpicSchema } from "@/lib/validation/epic";
import { createEpic } from "@/features/epic/data/mutations";
import { epicMapper } from "@/features/epic/epic.mapper";
import { revalidatePath } from "next/cache";

/**
 * Server Action : Crée un nouvel epic dans un projet.
 * Vérifie l'authentification, valide les données, appelle la mutation,
 * revalide le cache et retourne le résultat.
 *
 * @param projectId - Identifiant du projet parent
 * @param workspaceId - Identifiant du workspace (pour revalidation)
 * @param teamId - Identifiant de l'équipe (pour revalidation)
 * @param data - Données du formulaire (non typées, seront validées par Zod)
 * @returns Promise<{ success: boolean; data?: Epic; error?: string }>
 */
export async function createEpicAction(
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

  // 2. Valider les données avec Zod
  const parsed = CreateEpicSchema.safeParse(data);
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message || "Données invalides",
    };
  }

  // 3. Appeler la mutation
  try {
    const epic = await createEpic(parsed.data, projectId, session.user.id);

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
