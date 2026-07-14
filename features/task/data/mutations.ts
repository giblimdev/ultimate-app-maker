//

/*
path: "features/task/data/mutations.ts",
    displayOrder: 9,
    role: "Mutations Prisma (écriture) pour les tâches",
    responsibilities: [
      "createTask(data, userId) — inclut les assignations (createMany)",
      "updateTask(id, userId, data) — met à jour les assignations (deleteMany + createMany)",
      "deleteTask(id, userId) — cascade sur TaskAssignment",
      "reorderTasks(userId, orderedIds: string[]) -> transaction prisma.$transaction",
    ],
    fonctionnement: "Fonctions pures, sans auth() ni revalidatePath.",
    useby: [
      "actions/task/createTask.ts",
      "actions/task/updateTask.ts",
      "actions/task/deleteTask.ts",
      "actions/task/reorderTasks.ts",
    ], 
    props: ["Aucune (fonctions)"],
    imports: [
      "import prisma from @/lib/prisma;",
      "import type { Task, TaskAssignment, Prisma } from @/lib/generated/prisma/client;",
    ],
    exports: [""],
    sideEffects: [],
    status: "to-dev",
    note: "Les assignations sont gérées via un tableau de userIds dans le formulaire.",
    type: "server",

*/
// features/task/data/mutations.ts
import prisma from "@/lib/prisma";
import type { TaskStatus, Priority } from "@/lib/generated/prisma/client";
import type { TaskFormValues } from "../task.types";

/**
 * Crée une nouvelle tâche avec ses assignations.
 * Calcule automatiquement displayOrder = max(displayOrder de la userStory) + 1.
 * @param data - Les valeurs du formulaire (déjà mappées et validées)
 * @param creatorId - Identifiant de l'utilisateur créateur
 * @returns La tâche créée (PrismaTask) avec ses assignations
 */
export async function createTask(
  data: {
    title: string;
    description?: string;
    slug: string;
    status: TaskStatus;
    priority: Priority;
    userStoryId: string;
    assignedUserIds: string[];
  },
  creatorId: string,
) {
  // Récupérer le displayOrder maximum actuel pour cette userStory
  const last = await prisma.task.findFirst({
    where: { userStoryId: data.userStoryId },
    orderBy: { displayOrder: "desc" },
    select: { displayOrder: true },
  });
  const displayOrder = (last?.displayOrder ?? -1) + 1;

  const { assignedUserIds, ...taskData } = data;

  return prisma.task.create({
    data: {
      ...taskData,
      displayOrder,
      creatorId,
      assignments: {
        createMany: {
          data: assignedUserIds.map((userId) => ({
            teamMemberId: userId,
          })),
        },
      },
    },
    include: {
      assignments: true,
    },
  });
}

/**
 * Met à jour une tâche existante.
 * Vérifie d'abord que la tâche appartient bien à l'utilisateur (créateur).
 * @param id - Identifiant de la tâche
 * @param userId - Identifiant de l'utilisateur (pour sécuriser l'accès)
 * @param data - Données partielles à mettre à jour (provenant de UpdateTaskSchema)
 * @returns La tâche mise à jour (PrismaTask) avec ses assignations
 * @throws Error si la tâche n'existe pas ou n'appartient pas à l'utilisateur
 */
export async function updateTask(
  id: string,
  userId: string,
  data: Partial<{
    title: string;
    description?: string;
    slug: string;
    status: TaskStatus;
    priority: Priority;
    userStoryId: string;
    assignedUserIds: string[];
  }>,
) {
  // Vérifier l'appartenance (créateur)
  const existing = await prisma.task.findFirst({
    where: { id, creatorId: userId },
    select: { id: true },
  });
  if (!existing) {
    throw new Error(
      "Tâche non trouvée ou vous n'avez pas les droits pour la modifier",
    );
  }

  const { assignedUserIds, ...updateData } = data;

  // Transaction pour garantir atomicité
  return prisma.$transaction(async (tx) => {
    // Mise à jour des champs de base
    await tx.task.update({
      where: { id },
      data: updateData,
    });

    // Gestion des assignations si fournies
    if (assignedUserIds !== undefined) {
      // Supprimer les assignations existantes
      await tx.taskAssignment.deleteMany({
        where: { taskId: id },
      });
      // Créer les nouvelles
      if (assignedUserIds.length > 0) {
        await tx.taskAssignment.createMany({
          data: assignedUserIds.map((userId) => ({
            taskId: id,
            teamMemberId: userId,
          })),
        });
      }
    }

    // Récupérer la tâche complète avec ses assignations
    return tx.task.findUnique({
      where: { id },
      include: { assignments: true },
    });
  });
}

/**
 * Supprime une tâche.
 * Vérifie que la tâche appartient bien à l'utilisateur (créateur).
 * @param id - Identifiant de la tâche
 * @param userId - Identifiant de l'utilisateur
 * @returns La tâche supprimée (PrismaTask)
 * @throws Error si la tâche n'existe pas ou n'appartient pas à l'utilisateur
 */
export async function deleteTask(id: string, userId: string) {
  const existing = await prisma.task.findFirst({
    where: { id, creatorId: userId },
    select: { id: true },
  });
  if (!existing) {
    throw new Error(
      "Tâche non trouvée ou vous n'avez pas les droits pour la supprimer",
    );
  }
  return prisma.task.delete({
    where: { id },
    include: { assignments: true },
  });
}

/**
 * Réordonne les tâches d'une userStory (ou globalement).
 * Met à jour displayOrder de chaque tâche selon l'ordre fourni.
 * Exécute une transaction pour garantir l'atomicité.
 * @param userId - Identifiant de l'utilisateur (pour vérifier qu'il est créateur de toutes les tâches)
 * @param orderedIds - Liste des identifiants dans l'ordre souhaité
 * @returns Résultat de la transaction (tableau des tâches mises à jour)
 * @throws Error si un identifiant n'appartient pas à l'utilisateur
 */
export async function reorderTasks(userId: string, orderedIds: string[]) {
  // Vérifier que toutes les tâches appartiennent à l'utilisateur
  const tasks = await prisma.task.findMany({
    where: { id: { in: orderedIds }, creatorId: userId },
    select: { id: true },
  });
  if (tasks.length !== orderedIds.length) {
    throw new Error(
      "Certaines tâches ne vous appartiennent pas ou n'existent pas",
    );
  }

  return prisma.$transaction(
    orderedIds.map((id, index) =>
      prisma.task.update({
        where: { id },
        data: { displayOrder: index },
      }),
    ),
  );
}
