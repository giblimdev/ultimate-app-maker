//

/*

path: "actions/project/createProject.ts",
    displayOrder: 11,
    role: "Créer un projet",
    responsibilities: [
      "Vérifier l'authentification",
      "Valider avec CreateProjectSchema (safeParse)",
      "Appeler mutations.createProject avec teamId et creatorId (session.user.id)",
      "Mapper le résultat via projectMapper.toDto",
      "revalidatePath(`/workspaces/${workspaceId}/teams/${teamId}/projects`)",
    ],
    fonctionnement: "Server Action. Reçoit teamId, workspaceId et data (unknown).",
    useby: ["features/project/components/ProjectDialog.tsx (mode='create')"],
    props: ["teamId: string", "workspaceId: string", "data: unknown"],
    imports: [
      "auth",
      "CreateProjectSchema",
      "createProject (mutation)",
      "projectMapper",
      "revalidatePath",
    ],
    exports: ["createProjectAction"],
    sideEffects: [],
    status: "to-dev",
    note: "workspaceId n'est pas utilisé par la mutation mais sert pour revalidatePath.",
    type: "action",

*/
// actions/project/createProject.ts

"use server";

import { auth } from "@/lib/auth/auth";
import { headers } from "next/headers";
import { CreateProjectSchema } from "@/lib/validation/project";
import { createProject } from "@/features/project/data/mutations";
import { projectMapper } from "@/features/project/project.mapper";
import { revalidatePath } from "next/cache";

/**
 * Server Action : Crée un nouveau projet dans une équipe.
 * Vérifie l'authentification, valide les données, appelle la mutation,
 * revalide le cache et retourne le résultat.
 *
 * @param teamId - Identifiant de l'équipe parente
 * @param workspaceId - Identifiant du workspace (pour revalidation)
 * @param data - Données du formulaire (non typées, seront validées par Zod)
 * @returns Promise<{ success: boolean; data?: Project; error?: string }>
 */
export async function createProjectAction(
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

  // 2. Valider les données avec Zod
  const parsed = CreateProjectSchema.safeParse(data);
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message || "Données invalides",
    };
  }

  // 3. Appeler la mutation
  try {
    const project = await createProject(parsed.data, teamId, session.user.id);

    // 4. Revalider le chemin pour mettre à jour le cache
    revalidatePath(`/workspaces/${workspaceId}/teams/${teamId}/projects`);

    // 5. Retourner le résultat mappé
    return { success: true, data: projectMapper.toDto(project) };
  } catch (error) {
    // Gérer les erreurs métier (ex: contrainte d'unicité, équipe inexistante)
    return {
      success: false,
      error: error instanceof Error ? error.message : "Une erreur est survenue",
    };
  }
}
