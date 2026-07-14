//

/*

path: "actions/task/deleteTask.ts",
    displayOrder: 13,
    role: "Supprimer une tâche",
    responsibilities: [
      "Vérifier l'authentification",
      "Vérifier la propriété via userId",
      "Appeler mutations.deleteTask",
      "revalidatePath('/tasks')",
    ],
    fonctionnement: "Server Action. Retourne { success, error? }.",
    useby: ["components/task/TaskDeleteDialog.tsx"],
    props: ["id: string"],
    imports: ["auth", "deleteTask (mutation)", "revalidatePath"],
    exports: [""],
    sideEffects: [],
    status: "to-dev",
    note: "Hard delete (cascade).",
    type: "action",
  },
  

*/
// actions/task/deleteTask.ts
"use server";

import { auth } from "@/lib/auth/auth";
import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { deleteTask } from "@/features/task/data/mutations";

/**
 * Server Action : Supprime une tâche (hard delete).
 * Vérifie l'authentification et la propriété (créateur) via la mutation.
 *
 * @param id - Identifiant de la tâche à supprimer
 * @returns Promise<{ success: boolean; error?: string }>
 */
export async function deleteTaskAction(id: string) {
  try {
    // 1. Authentification
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session?.user) {
      return { success: false, error: "Non authentifié" };
    }

    // 2. Appeler la mutation (vérifie que l'utilisateur est le créateur)
    await deleteTask(id, session.user.id);

    // 3. Revalider le cache
    revalidatePath("/tasks");

    return { success: true };
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Erreur lors de la suppression";
    return { success: false, error: message };
  }
}
