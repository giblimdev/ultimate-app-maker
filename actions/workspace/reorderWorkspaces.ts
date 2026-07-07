//

/*

path: "actions/workspace/reorderWorkspaces.ts",
    displayOrder: 14,
    role: "Persister le nouvel ordre",
    responsibilities: [
      "Vérifier l'authentification",
      "Appeler mutations.reorderWorkspaces(userId, orderedIds)",
      "revalidatePath('/workspaces')",
    ],
    fonctionnement:
      "Server Action. Reçoit un tableau d'IDs ordonnés. Exécute la transaction Prisma.",
    useby: ["stores/workspaceStore.ts (commitReorder)"],
    props: ["orderedIds: string[]"],
    imports: ["auth", "reorderWorkspaces (mutation)", "revalidatePath"],
    sideEffects: [],
    status: "a_creer",
    type: "action",

*/
// actions/workspace/reorderWorkspaces.ts

"use server";

import { auth } from "@/lib/auth/auth";
import { headers } from "next/headers";
import { ReorderWorkspacesSchema } from "@/lib/validation/workspace";
import { reorderWorkspaces } from "@/features/workspace/data/mutations";
import { revalidatePath } from "next/cache";

/**
 * Server Action : Réorganise les workspaces (drag & drop).
 * - Vérifie l'authentification via auth.api.getSession()
 * - Valide les données avec ReorderWorkspacesSchema (Zod)
 * - Appelle mutations.reorderWorkspaces
 * - Revalide le cache de la page /workspaces
 *
 * @param orderedIds - Tableau des IDs dans l'ordre souhaité
 * @returns { success: boolean; error?: string }
 */
export async function reorderWorkspacesAction(
  orderedIds: string[],
): Promise<{ success: boolean; error?: string }> {
  // 1. Authentification
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session?.user?.id) {
    return { success: false, error: "Non authentifié" };
  }

  // 2. Validation Zod
  const parsed = ReorderWorkspacesSchema.safeParse({ orderedIds });
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message || "Données invalides",
    };
  }

  try {
    // 3. Appel à la mutation
    await reorderWorkspaces(session.user.id, parsed.data.orderedIds);

    // 4. Revalidation du cache
    revalidatePath("/workspaces");

    return { success: true };
  } catch (error) {
    console.error("Erreur reorderWorkspaces:", error);
    return { success: false, error: "Erreur lors de la réorganisation" };
  }
}
