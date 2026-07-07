//

/*


 path: "actions/team/getTeams.ts",
    displayOrder: 10,
    role: "Récupérer la liste des équipes (SSR)",
    responsibilities: [
      "Vérifier l'authentification via auth() (existant)",
      "Vérifier que l'utilisateur a accès au workspace (optionnel)",
      "Appeler queries.getTeamsByWorkspace(workspaceId)",
      "Mapper les résultats via teamMapper.toDto",
    ],
    fonctionnement: "Server Action. Retourne Team[].",
    useby: [
      "app/workspaces/[workspaceId]/teams/page.tsx",
      "stores/teamStore.ts (refresh)",
    ],
    props: ["workspaceId: string"],
    imports: [
      "auth (@/lib/auth/auth, existant)",
      "getTeamsByWorkspace (features/team/data/queries)",
      "teamMapper (features/team/team.mapper)",
    ],
    exports: ["getTeams"],
    sideEffects: [],
    status: "to-dev",
    note: "auth() est déjà implémenté.",
    type: "action",
  },
  
*/
// actions/team/getTeams.ts

import { auth } from "@/lib/auth/auth";
import { headers } from "next/headers";
import { getTeamsByWorkspace } from "@/features/team/data/queries";
import { teamMapper } from "@/features/team/team.mapper";
import type { Team } from "@/features/team/team.types";

/**
 * Server Action : Récupère la liste des équipes d'un workspace donné.
 * Vérifie l'authentification de l'utilisateur avant d'accéder aux données.
 *
 * @param workspaceId - Identifiant du workspace
 * @returns Promise<Team[]> - Liste des équipes (DTO métier)
 */
export async function getTeams(workspaceId: string): Promise<Team[]> {
  // 1. Récupérer la session via l'API de better-auth
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    throw new Error("Unauthorized");
  }

  // 2. (Optionnel) Vérifier que l'utilisateur a accès au workspace.
  //    À implémenter selon votre logique métier (ex: membership).

  // 3. Récupérer les données brutes depuis la base
  const rawTeams = await getTeamsByWorkspace(workspaceId);

  // 4. Mapper vers le DTO métier
  const teams = rawTeams.map(teamMapper.toDto);

  // 5. Retourner le résultat
  return teams;
}
