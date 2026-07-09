//

/*
 path: "features/user-story/data/mutations.ts",
    displayOrder: 11,
    role: "Mutations Prisma (écriture)",
    responsibilities: [
      "createUserStory(data, projectId, creatorId, epicId?) — calcule displayOrder = max + 1, et si epicId est fourni, ajoute la relation via EpicUserStory",
      "updateUserStory(id, projectId, data) — vérifie l'appartenance",
      "deleteUserStory(id, projectId) — vérifie l'appartenance",
      "reorderUserStories(projectId, orderedIds) — transaction",
    ],
    fonctionnement: "Fonctions async pures, sans auth/revalidatePath.",
    useby: [
      "actions/user-story/createUserStory.ts",
      "actions/user-story/updateUserStory.ts",
      "actions/user-story/deleteUserStory.ts",
      "actions/user-story/reorderUserStories.ts",
    ],
    props: ["Aucune"],
    imports: [
      "prisma (@/lib/prisma)",
      "UserStoryFormValues (../user-story.types)",
    ],
    exports: [
      "createUserStory",
      "updateUserStory",
      "deleteUserStory",
      "reorderUserStories",
    ],
    sideEffects: ["Écriture base"],
    status: "to-dev",
    note: "La relation avec Epic est gérée dans createUserStory si epicId est fourni.",
    type: "server",
*/
import prisma from "@/lib/prisma";
import type { UserStoryFormValues } from "@/features/user-story/user-story.types";

/**
 * Crée une nouvelle user story dans un projet.
 * Calcule automatiquement le displayOrder (max + 1).
 * Si epicId est fourni, crée la relation dans EpicUserStory.
 *
 * @param data - Données du formulaire
 * @param projectId - ID du projet parent
 * @param creatorId - ID de l'utilisateur créateur
 * @param epicId - ID de l'epic optionnel (pour la relation)
 * @returns La user story créée (Prisma)
 */
export async function createUserStory(
  data: UserStoryFormValues,
  projectId: string,
  creatorId: string,
  epicId?: string,
) {
  // Calcul du displayOrder
  const maxOrder = await prisma.userStory.aggregate({
    where: { projectId },
    _max: { displayOrder: true },
  });
  const displayOrder = (maxOrder._max.displayOrder ?? -1) + 1;

  // Création de la user story
  const userStory = await prisma.userStory.create({
    data: {
      name: data.name,
      slug: data.slug,
      description: data.description,
      isActive: data.isActive ?? true,
      displayOrder,
      projectId,
      creatorId,
    },
  });

  // Si epicId est fourni, créer la relation dans EpicUserStory
  if (epicId) {
    await prisma.epicUserStory.create({
      data: {
        epicId,
        userStoryId: userStory.id,
      },
    });
  }

  return userStory;
}

/**
 * Met à jour une user story existante.
 * Vérifie d'abord l'appartenance au projet.
 *
 * @param id - ID de la user story
 * @param projectId - ID du projet
 * @param data - Données partielles à mettre à jour
 * @returns La user story mise à jour
 */
export async function updateUserStory(
  id: string,
  projectId: string,
  data: Partial<UserStoryFormValues>,
) {
  // Vérifier l'appartenance
  const existing = await prisma.userStory.findFirst({
    where: { id, projectId },
  });
  if (!existing) {
    throw new Error("User story non trouvée ou n'appartient pas au projet");
  }

  return prisma.userStory.update({
    where: { id },
    data: {
      name: data.name,
      slug: data.slug,
      description: data.description,
      isActive: data.isActive,
    },
  });
}

/**
 * Supprime une user story.
 * Vérifie d'abord l'appartenance au projet.
 * La suppression en cascade supprimera les relations (EpicUserStory, SprintUserStory, Task).
 *
 * @param id - ID de la user story
 * @param projectId - ID du projet
 * @returns La user story supprimée
 */
export async function deleteUserStory(id: string, projectId: string) {
  // Vérifier l'appartenance
  const existing = await prisma.userStory.findFirst({
    where: { id, projectId },
  });
  if (!existing) {
    throw new Error("User story non trouvée ou n'appartient pas au projet");
  }

  return prisma.userStory.delete({
    where: { id },
  });
}

/**
 * Réorganise l'ordre des user stories d'un projet.
 * Met à jour displayOrder de chaque user story selon l'ordre donné.
 *
 * @param projectId - ID du projet
 * @param orderedIds - Liste des IDs dans le nouvel ordre
 */
export async function reorderUserStories(
  projectId: string,
  orderedIds: string[],
) {
  // Transaction pour mettre à jour displayOrder
  await prisma.$transaction(
    orderedIds.map((id, index) =>
      prisma.userStory.update({
        where: { id },
        data: { displayOrder: index },
      }),
    ),
  );
}
