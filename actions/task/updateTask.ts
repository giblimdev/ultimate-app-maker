//

/*
{
    path: "actions/task/updateTask.ts",
    displayOrder: 12,
    role: "Modifier une tâche",
    responsibilities: [
      "Vérifier l'authentification",
      "Vérifier la propriété via userId dans la mutation",
      "Valider les données avec UpdateTaskSchema",
      "Appeler mutations.updateTask",
      "revalidatePath('/tasks')",
    ],
    fonctionnement: "Server Action. Retourne { success, data?, error? }.",
    useby: ["components/task/TaskDialog.tsx (mode='edit')"],
    props: ["id: string", "data: Partial<TaskFormValues>"],
    imports: [
      "auth",
      "UpdateTaskSchema",
      "updateTask (mutation)",
      "task.mapper (toDto)",
      "revalidatePath",
    ], 
    exports: [""],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "action",


*/
// actions/task/updateTask.ts
"use server";

import { auth } from "@/lib/auth/auth";
import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { UpdateTaskSchema } from "@/lib/validation/task";
import { updateTask } from "@/features/task/data/mutations";
import { toDto } from "@/features/task/task.mapper";
import type { TaskFormValues } from "@/features/task/task.types";
import type { TaskStatus, Priority } from "@/lib/generated/prisma/client";

/**
 * Server Action : Met à jour une tâche existante.
 *
 * @param id - Identifiant de la tâche
 * @param data - Données partielles du formulaire
 * @returns Promise<{ success: boolean; data?: TaskDTO; error?: string }>
 */
export async function updateTaskAction(
  id: string,
  data: Partial<TaskFormValues>,
) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session?.user) {
      return { success: false, error: "Non authentifié" };
    }

    const validated = UpdateTaskSchema.parse(data);

    const updateData: {
      title?: string;
      description?: string;
      slug?: string;
      status?: TaskStatus;
      priority?: Priority;
      userStoryId?: string;
      assignedUserIds?: string[];
    } = {};

    if (validated.title !== undefined) updateData.title = validated.title;
    if (validated.description !== undefined)
      updateData.description = validated.description;
    if (validated.slug !== undefined)
      updateData.slug = validated.slug.trim() || undefined;
    if (validated.userStoryId !== undefined)
      updateData.userStoryId = validated.userStoryId;
    if (validated.assignedUserIds !== undefined)
      updateData.assignedUserIds = validated.assignedUserIds;
    if (validated.status !== undefined)
      updateData.status = validated.status as TaskStatus;
    if (validated.priority !== undefined)
      updateData.priority = validated.priority as Priority;

    const updatedTask = await updateTask(id, session.user.id, updateData);

    // Vérification de sécurité (normalement non-null car la mutation lève une erreur si introuvable)
    if (!updatedTask) {
      return { success: false, error: "Tâche non trouvée" };
    }

    revalidatePath("/tasks");

    return {
      success: true,
      data: toDto(updatedTask),
    };
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Erreur lors de la mise à jour";
    return { success: false, error: message };
  }
}
