//

/*


path: "actions/task/getTasks.ts",
    displayOrder: 10,
    role: "Récupérer la liste des tâches (SSR)",
    responsibilities: [
      "Vérifier l'authentification via auth()",
      "Appeler queries.getTasksByUser(session.user.id, filters)",
      "Mapper les résultats Prisma en DTO via task.mapper.toDto",
    ],
    fonctionnement: "Server Action. Retourne Task[].",
    useby: ["app/tasks/page.tsx", "stores/taskStore.ts (refresh)"],
    props: ["filters?: { userStoryId?: string; status?: TaskStatus }"],
    imports: [
      "import { auth } from @/lib/auth/auth;",
      "getTasksByUser (queries)",
      "task.mapper (toDto)",
    ],
    exports: [""],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "action",
    */

// actions/task/getTasks.ts
"use server";

import { auth } from "@/lib/auth/auth";
import { headers } from "next/headers";
import { getTasksByUser } from "@/features/task/data/queries";
import type { TaskFilters } from "@/features/task/data/queries";
import { toDto } from "@/features/task/task.mapper";
import type { Task as TaskDTO } from "@/features/task/task.types";

/**
 * Server Action : Récupère la liste des tâches accessibles à l'utilisateur authentifié.
 * Vérifie l'authentification via better-auth avant d'accéder aux données.
 *
 * @param filters - Filtres optionnels (userStoryId, status)
 * @returns Promise<TaskDTO[]> - Liste des tâches au format DTO métier
 * @throws {Error} - Si l'utilisateur n'est pas authentifié
 */
export async function getTasks(filters?: TaskFilters): Promise<TaskDTO[]> {
  // 1. Récupérer la session via better-auth
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    throw new Error("Unauthorized");
  }

  // 2. Récupérer les données brutes depuis la base
  const rawTasks = await getTasksByUser(session.user.id, filters);

  // 3. Mapper vers le DTO métier
  const tasks = rawTasks.map(toDto);

  return tasks;
}
