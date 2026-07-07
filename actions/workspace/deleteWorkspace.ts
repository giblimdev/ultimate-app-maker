//

/*
path: "actions/workspace/deleteWorkspace.ts",
    displayOrder: 13,
    role: "Supprimer un workspace",
    responsibilities: [
      "Vérifier l'authentification",
      "Vérifier la propriété (via userId dans la mutation)",
      "Appeler mutations.deleteWorkspace",
      "revalidatePath('/workspaces')",
    ],
    fonctionnement:
      "Server Action. Supprime par ID. Retourne { success, error? }.",
    useby: ["features/workspace/components/WorkspaceDeleteDialog.tsx"],
    props: ["id: string"],
    imports: ["auth", "deleteWorkspace (mutation)", "revalidatePath"],
    sideEffects: [],
    status: "a_creer",
    note: "Hard delete ou soft delete (champ deletedAt) ? À confirmer — impacte le schéma Prisma et la requête getWorkspacesByUser.",
    type: "action",

*/
// actions/workspace/deleteWorkspace.ts

"use server";

import { auth } from "@/lib/auth/auth";
import { headers } from "next/headers";
import { deleteWorkspace } from "@/features/workspace/data/mutations";
import { revalidatePath } from "next/cache";

/**
 * Server Action : Supprime un workspace.
 * - Vérifie l'authentification via auth.api.getSession()
 * - Appelle mutations.deleteWorkspace
 * - Revalide le cache de la page /workspaces
 *
 * @param id - Identifiant du workspace à supprimer
 * @returns { success: boolean; error?: string }
 */
export async function deleteWorkspaceAction(
  id: string,
): Promise<{ success: boolean; error?: string }> {
  // 1. Authentification
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session?.user?.id) {
    return { success: false, error: "Non authentifié" };
  }

  try {
    // 2. Appel à la mutation
    const deleted = await deleteWorkspace(id, session.user.id);

    // 3. Vérification du résultat
    if (!deleted) {
      return { success: false, error: "Workspace non trouvé ou non autorisé" };
    }

    // 4. Revalidation du cache
    revalidatePath("/workspaces");

    return { success: true };
  } catch (error) {
    console.error("Erreur deleteWorkspace:", error);
    return {
      success: false,
      error: "Erreur lors de la suppression du workspace",
    };
  }
}
