//

/*

 path: "actions/task/reorderTasks.ts",
    displayOrder: 14,
    role: "Persister le nouvel ordre des tâches",
    responsibilities: [
      "Vérifier l'authentification",
      "Appeler mutations.reorderTasks(userId, orderedIds)",
      "revalidatePath('/tasks')",
    ],
    fonctionnement: "Server Action. Reçoit un tableau d'IDs ordonnés.",
    useby: ["stores/taskStore.ts (commitReorder)"],
    props: ["orderedIds: string[]"],
    imports: ["auth", "reorderTasks (mutation)", "revalidatePath"],
    exports: [""],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "action",
 
*/
// actions/task/reorderTasks.ts
"use server";

import { auth } from "@/lib/auth/auth";
import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { reorderTasks } from "@/features/task/data/mutations";

/**
 * Server Action : Persiste le nouvel ordre des tâches.
 * Vérifie l'authentification, puis met à jour les displayOrder via une transaction.
 *
 * @param orderedIds - Tableau des identifiants de tâches dans l'ordre souhaité
 * @returns Promise<{ success: boolean; error?: string }>
 */
export async function reorderTasksAction(orderedIds: string[]) {
  try {
    // 1. Authentification
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session?.user) {
      return { success: false, error: "Non authentifié" };
    }

    // 2. Appeler la mutation (vérifie que toutes les tâches appartiennent à l'utilisateur)
    await reorderTasks(session.user.id, orderedIds);

    // 3. Revalider le cache de la page
    revalidatePath("/tasks");

    return { success: true };
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Erreur lors du réordonnancement";
    return { success: false, error: message };
  }
}
