"use server";

import { auth } from "@/lib/auth/auth";
import { headers } from "next/headers";
import { getUserStoriesByProject } from "@/features/user-story/data/queries";
import { userStoryMapper } from "@/features/user-story/user-story.mapper";
import type { UserStory } from "@/features/user-story/user-story.types";

/**
 * Server Action : Récupère la liste des user stories d'un projet.
 * Vérifie l'authentification, interroge la base de données,
 * et mappe les résultats en DTO.
 *
 * @param projectId - Identifiant du projet
 * @returns Promise<UserStory[]> - Liste des user stories (ou tableau vide si non authentifié)
 */
export async function getUserStories(projectId: string): Promise<UserStory[]> {
  // 1. Vérifier l'authentification
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  if (!session?.user) {
    console.log("[getUserStories] Utilisateur non authentifié, retourne []");
    return [];
  }

  // 2. Récupérer les données via la couche queries
  console.log(
    `[getUserStories] Récupération des user stories pour le projet ${projectId}`,
  );
  const userStories = await getUserStoriesByProject(projectId);
  console.log(
    `[getUserStories] Nombre de user stories trouvées : ${userStories.length}`,
  );

  // 3. Mapper les résultats en DTO
  const mapped = userStories.map(userStoryMapper.toDto);
  console.log(`[getUserStories] Données mappées :`, mapped);

  return mapped;
}
