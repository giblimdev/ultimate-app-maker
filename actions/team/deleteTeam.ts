//

/*
 path: "actions/team/deleteTeam.ts",
    displayOrder: 13,
    role: "Supprimer une équipe",
    responsibilities: [
      "Vérifier l'authentification",
      "Appeler mutations.deleteTeam (qui vérifie l'appartenance au workspace)",
      "revalidatePath(`/workspaces/${workspaceId}/teams`)",
    ],
    fonctionnement: "Server Action.",
    useby: ["features/team/components/TeamDeleteDialog.tsx"],
    props: ["id: string", "workspaceId: string"],
    imports: [
      "auth (existant)",
      "deleteTeam (features/team/data/mutations)",
      "revalidatePath",
    ],
    exports: ["deleteTeamAction"],
    sideEffects: [],
    status: "to-dev",
    note: "Attention : le champ Prisma parent a onDelete: SetNull. Supprimer une équipe parente ne supprime pas ses enfants, elle les détache (parentId devient null). C'est voulu, mais informe l'utilisateur si nécessaire.",
    type: "action",

*/
// actions/team/deleteTeam.ts

"use server";

import { auth } from "@/lib/auth/auth";
import { headers } from "next/headers";
import { deleteTeam } from "@/features/team/data/mutations";
import { revalidatePath } from "next/cache";

/**
 * Server Action : Supprime une équipe.
 * Vérifie l'authentification, appelle la mutation, revalide le cache.
 *
 * Note : La suppression d'une équipe parente détache ses enfants (parentId = null)
 * grâce à onDelete: SetNull dans le modèle Prisma. Les enfants ne sont pas supprimés.
 *
 * @param id - Identifiant de l'équipe à supprimer
 * @param workspaceId - Identifiant du workspace
 * @returns Promise<{ success: boolean; error?: string }>
 */
export async function deleteTeamAction(id: string, workspaceId: string) {
  // 1. Vérifier l'authentification
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  if (!session?.user) {
    return { success: false, error: "Unauthorized" };
  }

  // 2. Appeler la mutation
  try {
    await deleteTeam(id, workspaceId);

    // 3. Revalider le chemin pour mettre à jour le cache
    revalidatePath(`/workspaces/${workspaceId}/teams`);

    return { success: true };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Une erreur est survenue",
    };
  }
}
