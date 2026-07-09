//

/*

 path: "features/user-story/data/queries.ts",
    displayOrder: 10,
    role: "Requêtes Prisma (lecture)",
    responsibilities: [
      "getUserStoriesByProject(projectId): Promise<PrismaUserStory[]> — triées par displayOrder ASC",
      "getUserStoryById(id, projectId): Promise<PrismaUserStory | null>",
      "getEpicUserStories(epicId): Promise<PrismaUserStory[]> — via la table de jonction EpicUserStory",
    ],
    fonctionnement: "Fonctions async pures, sans auth/revalidatePath.",
    useby: [
      "actions/user-story/getUserStories.ts",
      "actions/user-story/getEpicUserStories.ts",
    ],
    props: ["Aucune (fonctions)"],
    imports: [
      "prisma (@/lib/prisma)",
      "type UserStory as PrismaUserStory from @prisma/client",
    ],
    exports: [
      "getUserStoriesByProject",
      "getUserStoryById",
      "getEpicUserStories",
    ],
    sideEffects: ["Lecture base"],
    status: "to-dev",
    note: "Ne PAS importer auth() ici.",
    type: "server",
*/
import prisma from "@/lib/prisma";
import type { UserStory as PrismaUserStory } from "@/lib/generated/prisma/client";

/**
 * Récupère toutes les user stories d'un projet, triées par displayOrder.
 * @param projectId - ID du projet
 * @returns Liste des user stories Prisma
 */
export async function getUserStoriesByProject(
  projectId: string,
): Promise<PrismaUserStory[]> {
  return prisma.userStory.findMany({
    where: { projectId },
    orderBy: { displayOrder: "asc" },
  });
}

/**
 * Récupère une user story par son ID, en vérifiant qu'elle appartient bien au projet.
 * @param id - ID de la user story
 * @param projectId - ID du projet
 * @returns La user story ou null
 */
export async function getUserStoryById(
  id: string,
  projectId: string,
): Promise<PrismaUserStory | null> {
  return prisma.userStory.findFirst({
    where: { id, projectId },
  });
}

/**
 * Récupère toutes les user stories associées à un epic donné.
 * Utilise la table de jonction EpicUserStory pour récupérer les user stories liées.
 * @param epicId - ID de l'epic
 * @returns Liste des user stories Prisma
 */
export async function getEpicUserStories(
  epicId: string,
): Promise<PrismaUserStory[]> {
  const epicUserStories = await prisma.epicUserStory.findMany({
    where: { epicId },
    include: {
      userStory: true,
    },
    orderBy: {
      userStory: {
        displayOrder: "asc",
      },
    },
  });

  return epicUserStories.map((e) => e.userStory);
}
