//

/*path: "features/team/data/queries.ts",
    displayOrder: 8,
    role: "Requêtes Prisma (lecture) - couche d'accès aux données",
    responsibilities: [
      "getTeamsByWorkspace(workspaceId): Promise<PrismaTeam[]> — triées par displayOrder ASC",
      "getTeamById(id, workspaceId): Promise<PrismaTeam | null> — vérifie l'appartenance au workspace via le filtre where",
    ],
    fonctionnement:
      "Fonctions async pures : pas de auth(), pas de revalidatePath(). Prennent workspaceId en paramètre explicite (jamais déduit d'une session) pour rester réutilisables hors contexte web (scripts de seed, tests, jobs cron).",
    useby: ["actions/team/getTeams.ts"],
    props: ["Aucune (fonctions)"],
    imports: ["prisma (@/lib/prisma)", "Team (type Prisma, @prisma/client)"],
    exports: ["getTeamsByWorkspace", "getTeamById"],
    sideEffects: ["Lecture en base uniquement"],
    status: "to-dev",
    note: "Ne PAS importer auth() ici : la vérification d'identité est la responsabilité de la Server Action appelante, pas de cette couche.",
    type: "server",
    why: "Séparer la logique d'accès aux données de la logique métier (auth, validation, revalidation). Permet de réutiliser ces fonctions ailleurs que dans les Server Actions (scripts de seed, tests d'intégration, jobs).",
    dependsOn: ["lib/prisma.ts"],
    testStrategy:
      "Tester avec une base de test : vérifier que les requêtes retournent les bonnes données et respectent le filtre workspaceId (isolation multi-tenant).",
    exampleCode: `
import prisma from "@/lib/prisma";
import type { Team as PrismaTeam } from "@prisma/client";

export async function getTeamsByWorkspace(workspaceId: string): Promise<PrismaTeam[]> {
  return prisma.team.findMany({
    where: { workspaceId },
    orderBy: { displayOrder: "asc" },
  });
}

export async function getTeamById(id: string, workspaceId: string): Promise<PrismaTeam | null> {
  return prisma.team.findFirst({
    where: { id, workspaceId },
  });
}
`.trim(),

*/
// features/team/data/queries.ts

import prisma from "@/lib/prisma";
import type { Team as PrismaTeam } from "@/lib/generated/prisma/client";

/**
 * Récupère toutes les équipes d'un workspace donné, triées par ordre d'affichage.
 * @param workspaceId - Identifiant du workspace
 * @returns Liste des équipes (PrismaTeam[])
 */
export async function getTeamsByWorkspace(
  workspaceId: string,
): Promise<PrismaTeam[]> {
  return prisma.team.findMany({
    where: { workspaceId },
    orderBy: { displayOrder: "asc" },
  });
}

/**
 * Récupère une équipe par son ID, en vérifiant qu'elle appartient bien au workspace.
 * @param id - Identifiant de l'équipe
 * @param workspaceId - Identifiant du workspace
 * @returns L'équipe trouvée ou null
 */
export async function getTeamById(
  id: string,
  workspaceId: string,
): Promise<PrismaTeam | null> {
  return prisma.team.findFirst({
    where: { id, workspaceId },
  });
}
