//

/*

    path: "actions/team/createTeam.ts",
    displayOrder: 11,
    role: "Créer une équipe",
    responsibilities: [
      "Vérifier l'authentification",
      "Valider avec CreateTeamSchema (safeParse pour retourner une erreur propre plutôt que throw)",
      "Appeler mutations.createTeam avec workspaceId et creatorId (session.user.id)",
      "Mapper le résultat via teamMapper.toDto avant de le retourner",
      "revalidatePath(`/workspaces/${workspaceId}/teams`)",
    ],
    fonctionnement:
      "Server Action. Reçoit workspaceId et data (unknown, validé ici). Retourne { success, data?, error? }.",
    useby: ["features/team/components/TeamDialog.tsx (mode='create')"],
    props: ["workspaceId: string", "data: unknown"],
    imports: [
      "auth (existant)",
      "CreateTeamSchema (lib/validation/team)",
      "createTeam (features/team/data/mutations)",
      "teamMapper (features/team/team.mapper)",
      "revalidatePath (next/cache)",
    ],
    exports: ["createTeamAction"],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "action",
    exampleCode: `
"use server";
import { auth } from "@/lib/auth/auth";
import { CreateTeamSchema } from "@/lib/validation/team";
import { createTeam } from "@/features/team/data/mutations";
import { teamMapper } from "@/features/team/team.mapper";
import { revalidatePath } from "next/cache";

export async function createTeamAction(workspaceId: string, data: unknown) {
  const session = await auth();
  if (!session) return { success: false, error: "Unauthorized" };

  const parsed = CreateTeamSchema.safeParse(data);
  if (!parsed.success) return { success: false, error: parsed.error.message };

  const team = await createTeam(parsed.data, workspaceId, session.user.id);
  revalidatePath(\`/workspaces/\${workspaceId}/teams\`);
  return { success: true, data: teamMapper.toDto(team) };
}



*/
// actions/team/createTeam.ts

"use server";

import { auth } from "@/lib/auth/auth";
import { headers } from "next/headers";
import { CreateTeamSchema } from "@/lib/validation/team";
import { createTeam } from "@/features/team/data/mutations";
import { teamMapper } from "@/features/team/team.mapper";
import { revalidatePath } from "next/cache";

/**
 * Server Action : Crée une nouvelle équipe dans un workspace.
 * Vérifie l'authentification, valide les données, appelle la mutation,
 * revalide le cache et retourne le résultat.
 *
 * @param workspaceId - Identifiant du workspace
 * @param data - Données du formulaire (non typées, seront validées par Zod)
 * @returns Promise<{ success: boolean; data?: Team; error?: string }>
 */
export async function createTeamAction(workspaceId: string, data: unknown) {
  // 1. Vérifier l'authentification
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  if (!session?.user) {
    return { success: false, error: "Unauthorized" };
  }

  // 2. Valider les données avec Zod
  const parsed = CreateTeamSchema.safeParse(data);
  if (!parsed.success) {
    return { success: false, error: parsed.error.message };
  }

  // 3. Appeler la mutation
  try {
    const team = await createTeam(parsed.data, workspaceId, session.user.id);

    // 4. Revalider le chemin pour mettre à jour le cache
    revalidatePath(`/workspaces/${workspaceId}/teams`);

    // 5. Retourner le résultat mappé
    return { success: true, data: teamMapper.toDto(team) };
  } catch (error) {
    // Gérer les erreurs métier (ex: contrainte d'unicité, cycle de hiérarchie)
    return {
      success: false,
      error: error instanceof Error ? error.message : "Une erreur est survenue",
    };
  }
}
