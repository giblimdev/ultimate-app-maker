//

/*

path: "actions/user-story/createUserStory.ts",
    displayOrder: 14,
    role: "Créer une user story",
    responsibilities: [
      "Vérifier l'authentification",
      "Valider avec CreateUserStorySchema",
      "Appeler mutations.createUserStory (avec epicId optionnel)",
      "Mapper le résultat",
      "revalidatePath(`/workspaces/${workspaceId}/teams/${teamId}/projects/${projectId}/user-stories`)",
    ],
    fonctionnement: "Server Action.",
    useby: [
      "features/user-story/components/UserStoryDialog.tsx (mode='create')",
    ],
    props: [
      "projectId: string",
      "workspaceId: string",
      "teamId: string",
      "epicId?: string",
      "data: unknown",
    ],
    imports: [
      "auth",
      "CreateUserStorySchema",
      "createUserStory (mutation)",
      "userStoryMapper",
      "revalidatePath",
    ],
    exports: ["createUserStoryAction"],
    sideEffects: [],
    status: "to-dev",
    type: "action",
*/
"use server";

import { auth } from "@/lib/auth/auth";
import { headers } from "next/headers";
import { CreateUserStorySchema } from "@/lib/validation/user-story";
import { createUserStory } from "@/features/user-story/data/mutations";
import { userStoryMapper } from "@/features/user-story/user-story.mapper";
import { revalidatePath } from "next/cache";

interface CreateUserStoryActionProps {
  projectId: string;
  workspaceId: string;
  teamId: string;
  epicId?: string;
  data: unknown;
}

export async function createUserStoryAction({
  projectId,
  workspaceId,
  teamId,
  epicId,
  data,
}: CreateUserStoryActionProps) {
  console.log("[createUserStoryAction] 📥 Paramètres reçus :", {
    projectId,
    workspaceId,
    teamId,
    epicId,
    data,
  });

  // 1. Vérifier l'authentification
  console.log(
    "[createUserStoryAction] 🔐 Vérification de l'authentification...",
  );
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  if (!session?.user) {
    console.error("[createUserStoryAction] ❌ Non authentifié");
    return { success: false, error: "Non authentifié" };
  }
  console.log(
    "[createUserStoryAction] ✅ Utilisateur authentifié :",
    session.user.id,
  );

  // 2. Valider les données avec Zod
  console.log("[createUserStoryAction] 📝 Validation des données...");
  const parsed = CreateUserStorySchema.safeParse(data);
  if (!parsed.success) {
    console.error(
      "[createUserStoryAction] ❌ Validation échouée :",
      parsed.error.issues,
    );
    return {
      success: false,
      error: parsed.error.issues[0]?.message || "Données invalides",
    };
  }
  console.log("[createUserStoryAction] ✅ Données validées :", parsed.data);

  // 3. Appeler la mutation
  try {
    console.log("[createUserStoryAction] 💾 Création de la user story...");
    const userStory = await createUserStory(
      parsed.data,
      projectId,
      session.user.id,
      epicId,
    );
    console.log("[createUserStoryAction] ✅ User story créée :", userStory.id);

    // 4. Revalider le chemin complet
    const pathToRevalidate = `/workspaces/${workspaceId}/teams/${teamId}/projects/${projectId}/user-stories`;
    console.log(
      "[createUserStoryAction] 🔄 Revalidation du chemin :",
      pathToRevalidate,
    );
    revalidatePath(pathToRevalidate);

    if (epicId) {
      const epicPath = `/workspaces/${workspaceId}/teams/${teamId}/projects/${projectId}/epics/${epicId}/user-stories`;
      console.log(
        "[createUserStoryAction] 🔄 Revalidation du chemin epic :",
        epicPath,
      );
      revalidatePath(epicPath);
    }

    // 5. Retourner le résultat mappé
    const dto = userStoryMapper.toDto(userStory);
    console.log("[createUserStoryAction] ✅ Retour du DTO :", dto);
    return { success: true, data: dto };
  } catch (error) {
    console.error(
      "[createUserStoryAction] ❌ Erreur lors de la création :",
      error,
    );
    return {
      success: false,
      error: error instanceof Error ? error.message : "Une erreur est survenue",
    };
  }
}
