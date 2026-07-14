//

/*
path: "features/task/data/queries.ts",
    displayOrder: 8,
    role: "Requêtes Prisma (lecture) pour les tâches",
    responsibilities: [
      "getTasksByUser(userId, filters?: { userStoryId?: string, status?: TaskStatus }): Promise<Task[]>",
      "getTaskById(id, userId): Promise<Task | null>",
      "getTasksByUserStory(userStoryId, userId): Promise<Task[]>",
    ],
    fonctionnement:
      "Appels directs prisma.task.findMany / findFirst. Filtre userId obligatoire.",
    useby: ["actions/task/getTasks.ts"],
    props: ["Aucune (fonctions)"],
    imports: [
      "import prisma from @/lib/prisma;",
      "import type { Task, TaskStatus } from @/lib/generated/prisma/client;",
    ],
    exports: [""],
    sideEffects: [],
    status: "to-dev",
    note: "La récupération doit respecter les droits : soit créateur, soit assigné. À définir.",
    type: "server",


*/
// features/task/data/queries.ts
import prisma from "@/lib/prisma";
import type { Task, TaskStatus } from "@/lib/generated/prisma/client";
import type { Prisma } from "@/lib/generated/prisma/client";

// Type pour les filtres de récupération
export type TaskFilters = {
  userStoryId?: string;
  status?: TaskStatus;
};

/**
 * Récupère toutes les tâches accessibles à un utilisateur.
 * Un utilisateur peut voir une tâche s'il en est le créateur ou s'il y est assigné.
 * @param userId - Identifiant de l'utilisateur connecté
 * @param filters - Filtres optionnels (userStoryId, status)
 * @returns Promise<Task[]> - Liste des tâches avec leurs assignations
 */
export async function getTasksByUser(
  userId: string,
  filters?: TaskFilters,
): Promise<Task[]> {
  const where: Prisma.TaskWhereInput = {
    isActive: true,
    OR: [
      { creatorId: userId },
      { assignments: { some: { teamMemberId: userId } } },
    ],
  };

  if (filters?.userStoryId) {
    where.userStoryId = filters.userStoryId;
  }
  if (filters?.status) {
    where.status = filters.status;
  }

  return prisma.task.findMany({
    where,
    include: {
      assignments: true, // inclut les assignations pour l'affichage
      userStory: { select: { id: true, title: true } }, // exemple : on peut inclure les détails de la user story
    },
    orderBy: { displayOrder: "asc" },
  });
}

/**
 * Récupère une tâche par son identifiant, uniquement si accessible à l'utilisateur.
 * @param id - Identifiant de la tâche
 * @param userId - Identifiant de l'utilisateur connecté
 * @returns Promise<Task | null> - La tâche ou null si non trouvée / non accessible
 */
export async function getTaskById(
  id: string,
  userId: string,
): Promise<(Task & { assignments: { teamMemberId: string }[] }) | null> {
  return prisma.task.findFirst({
    where: {
      id,
      isActive: true,
      OR: [
        { creatorId: userId },
        { assignments: { some: { teamMemberId: userId } } },
      ],
    },
    include: {
      assignments: true,
    },
  });
}

/**
 * Récupère les tâches d'une user story spécifique, accessibles à l'utilisateur.
 * @param userStoryId - Identifiant de la user story
 * @param userId - Identifiant de l'utilisateur connecté
 * @returns Promise<Task[]> - Liste des tâches de la user story
 */
export async function getTasksByUserStory(
  userStoryId: string,
  userId: string,
): Promise<Task[]> {
  return getTasksByUser(userId, { userStoryId });
}
