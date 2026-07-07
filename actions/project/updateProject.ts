//

/*
path: "actions/project/updateProject.ts",
    displayOrder: 12,
    role: "Modifier un projet",
    responsibilities: [
      "Vérifier l'authentification",
      "Valider avec UpdateProjectSchema",
      "Appeler mutations.updateProject",
      "revalidatePath(`/workspaces/${workspaceId}/teams/${teamId}/projects`)",
    ],
    fonctionnement: "Server Action.",
    useby: ["features/project/components/ProjectDialog.tsx (mode='edit')"],
    props: ["id: string", "teamId: string", "workspaceId: string", "data: unknown"],
    imports: ["auth", "UpdateProjectSchema", "updateProject (mutation)", "revalidatePath"],
    exports: ["updateProjectAction"],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "action",
*/
// actions/project/updateProject.ts

"use server";

import { auth } from "@/lib/auth/auth";
import { headers } from "next/headers";
import { UpdateProjectSchema } from "@/lib/validation/project";
import { updateProject } from "@/features/project/data/mutations";
import { projectMapper } from "@/features/project/project.mapper";
import { revalidatePath } from "next/cache";
import type { Project } from "@/features/project/project.types";

/**
 * Server Action : Met à jour un projet existant.
 * Vérifie l'authentification, valide les données, appelle la mutation,
 * revalide le cache et retourne le résultat.
 *
 * @param id - Identifiant du projet à modifier
 * @param teamId - Identifiant de l'équipe parente
 * @param workspaceId - Identifiant du workspace (pour revalidation)
 * @param data - Données du formulaire (non typées, seront validées par Zod)
 * @returns Promise<{ success: boolean; data?: Project; error?: string }>
 */
export async function updateProjectAction(
  id: string,
  teamId: string,
  workspaceId: string,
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
  const parsed = UpdateProjectSchema.safeParse(data);
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message || "Données invalides",
    };
  }

  // 3. Appeler la mutation
  try {
    const project = await updateProject(id, teamId, parsed.data);

    // 4. Revalider le chemin pour mettre à jour le cache
    revalidatePath(`/workspaces/${workspaceId}/teams/${teamId}/projects`);

    // 5. Retourner le résultat mappé
    return { success: true, data: projectMapper.toDto(project) };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Une erreur est survenue",
    };
  }
}
