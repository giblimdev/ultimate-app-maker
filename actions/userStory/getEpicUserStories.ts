"use server";

import { auth } from "@/lib/auth/auth";
import { headers } from "next/headers";
import { getEpicUserStories as getEpicUserStoriesQuery } from "@/features/user-story/data/queries";
import { userStoryMapper } from "@/features/user-story/user-story.mapper";
import type { UserStory } from "@/features/user-story/user-story.types";

/**
 * Server Action : Récupère les user stories associées à un epic spécifique.
 * Vérifie l'authentification, interroge la base de données,
 * et mappe les résultats en DTO.
 *
 * @param epicId - Identifiant de l'epic
 * @returns Promise<UserStory[]> - Liste des user stories (ou tableau vide si non authentifié)
 */
export async function getEpicUserStories(epicId: string): Promise<UserStory[]> {
  // 🔥 LOG de l'epicId reçu
  console.log("[getEpicUserStories] 🔍 epicId reçu :", epicId);

  // 1. Vérifier l'authentification
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  if (!session?.user) {
    console.warn("[getEpicUserStories] ⚠️ Non authentifié, retourne []");
    return [];
  }
  console.log("[getEpicUserStories] ✅ Authentifié :", session.user.id);

  // 2. Récupérer les données via la couche queries
  const userStories = await getEpicUserStoriesQuery(epicId);
  console.log(
    `[getEpicUserStories] 📦 ${userStories.length} user stories trouvées (brutes)`,
  );

  // 3. Mapper les résultats en DTO
  const mapped = userStories.map(userStoryMapper.toDto);
  console.log(
    `[getEpicUserStories] ✅ ${mapped.length} user stories mappées retournées`,
  );

  return mapped;
}
