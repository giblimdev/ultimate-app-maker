//

/*path: "actions/team/updateTeam.ts",
    displayOrder: 12,
    role: "Modifier une équipe",
    responsibilities: [
      "Vérifier l'authentification",
      "Valider avec UpdateTeamSchema",
      "Appeler mutations.updateTeam (qui vérifie l'appartenance au workspace ET l'absence de cycle en interne)",
      "revalidatePath(`/workspaces/${workspaceId}/teams`)",
    ],
    fonctionnement: "Server Action.",
    useby: ["features/team/components/TeamDialog.tsx (mode='edit')"],
    props: ["id: string", "workspaceId: string", "data: unknown"],
    imports: [
      "auth (existant)",
      "UpdateTeamSchema",
      "updateTeam (features/team/data/mutations)",
      "revalidatePath",
    ],
    exports: ["updateTeamAction"],
    sideEffects: [],
    status: "to-dev",
    note: "Ne pas revérifier le cycle ici : c'est déjà fait par assertNoCycle dans mutations.ts. Cette action reste un simple chef d'orchestre.",
    type: "action",
  },*/
//

/*path: "actions/team/updateTeam.ts",
    displayOrder: 12,
    role: "Modifier une équipe",
    responsibilities: [
      "Vérifier l'authentification",
      "Valider avec UpdateTeamSchema",
      "Appeler mutations.updateTeam (qui vérifie l'appartenance au workspace ET l'absence de cycle en interne)",
      "revalidatePath(`/workspaces/${workspaceId}/teams`)",
    ],
    fonctionnement: "Server Action.",
    useby: ["features/team/components/TeamDialog.tsx (mode='edit')"],
    props: ["id: string", "workspaceId: string", "data: unknown"],
    imports: [
      "auth (existant)",
      "UpdateTeamSchema",
      "updateTeam (features/team/data/mutations)",
      "revalidatePath",
    ],
    exports: ["updateTeamAction"],
    sideEffects: [],
    status: "to-dev",
    note: "Ne pas revérifier le cycle ici : c'est déjà fait par assertNoCycle dans mutations.ts. Cette action reste un simple chef d'orchestre.",
    type: "action",
  },*/
// actions/team/updateTeam.ts

"use server";

import { auth } from "@/lib/auth/auth";
import { headers } from "next/headers";
import { UpdateTeamSchema } from "@/lib/validation/team";
import { updateTeam } from "@/features/team/data/mutations";
import { revalidatePath } from "next/cache";

/**
 * Server Action : Met à jour une équipe existante.
 * Vérifie l'authentification, valide les données, appelle la mutation,
 * revalide le cache et retourne le résultat.
 *
 * @param id - Identifiant de l'équipe à modifier
 * @param workspaceId - Identifiant du workspace
 * @param data - Données du formulaire (non typées, seront validées par Zod)
 * @returns Promise<{ success: boolean; data?: Team; error?: string }>
 */
export async function updateTeamAction(
  id: string,
  workspaceId: string,
  data: unknown,
) {
  // 1. Vérifier l'authentification
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  if (!session?.user) {
    return { success: false, error: "Unauthorized" };
  }

  // 2. Valider les données avec Zod (tous les champs optionnels)
  const parsed = UpdateTeamSchema.safeParse(data);
  if (!parsed.success) {
    return { success: false, error: parsed.error.message };
  }

  // 3. Appeler la mutation
  try {
    const team = await updateTeam(id, workspaceId, parsed.data);

    // 4. Revalider le chemin pour mettre à jour le cache
    revalidatePath(`/workspaces/${workspaceId}/teams`);

    // 5. Retourner le résultat mappé
    return { success: true, data: team };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Une erreur est survenue",
    };
  }
}
