//

/*

path: "actions/task/createTask.ts",
    displayOrder: 11,
    role: "Créer une tâche",
    responsibilities: [
      "Vérifier l'authentification",
      "Valider les données avec CreateTaskSchema (Zod)",
      "Appeler mutations.createTask",
      "revalidatePath('/tasks')",
    ],
    fonctionnement: "Server Action. Retourne { success, data?, error? }.",
    useby: ["components/task/TaskDialog.tsx (mode='create')"],
    props: ["data: TaskFormValues"],
    imports: [
      "auth",
      "CreateTaskSchema",
      "createTask (mutation)",
      "revalidatePath",
    ],
    exports: [""], 
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "action",
*/
// actions/task/createTask.ts
"use server";

import { auth } from "@/lib/auth/auth";
import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { CreateTaskSchema } from "@/lib/validation/task";
import { createTask } from "@/features/task/data/mutations";
import { toDto } from "@/features/task/task.mapper";
import { slugify } from "@/lib/utils/slugify";
import type { TaskFormValues } from "@/features/task/task.types";
import type { TaskStatus, Priority } from "@/lib/generated/prisma/client";

/**
 * Server Action : Crée une nouvelle tâche.
 */
export async function createTaskAction(data: TaskFormValues) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session?.user) {
      return { success: false, error: "Non authentifié" };
    }

    const validated = CreateTaskSchema.parse(data);
    const slug = validated.slug?.trim() || slugify(validated.title);

    const createData = {
      title: validated.title,
      description: validated.description,
      slug,
      status: validated.status as TaskStatus, // Cast explicite
      priority: validated.priority as Priority, // Cast explicite
      userStoryId: validated.userStoryId,
      assignedUserIds: validated.assignedUserIds,
    };

    const createdTask = await createTask(createData, session.user.id);
    revalidatePath("/tasks");

    return {
      success: true,
      data: toDto(createdTask),
    };
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Erreur lors de la création";
    return { success: false, error: message };
  }
}
