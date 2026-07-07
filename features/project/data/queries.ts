//

/*
 path: "features/project/data/queries.ts",
    displayOrder: 8,
    role: "Requêtes Prisma (lecture) - couche d'accès aux données",
    responsibilities: [
      "getProjectsByTeam(teamId): Promise<PrismaProject[]> — triées par displayOrder ASC",
      "getProjectById(id, teamId): Promise<PrismaProject | null> — vérifie l'appartenance à l'équipe",
    ],
    fonctionnement:
      "Fonctions async pures : pas de auth(), pas de revalidatePath(). Prenent teamId en paramètre explicite.",
    useby: ["actions/project/getProjects.ts"],
    props: ["Aucune (fonctions)"],
    imports: ["prisma (@/lib/prisma)", "type Project as PrismaProject from @prisma/client"],
    exports: ["getProjectsByTeam", "getProjectById"],
    sideEffects: ["Lecture base"],
    status: "to-dev",
    note: "Ne PAS importer auth() ici.",
    type: "server",
    why: "Séparer l'accès aux données de la logique métier.",
    dependsOn: ["lib/prisma.ts"],
    testStrategy: "Tester les requêtes avec filtre teamId.",
*/
// features/project/data/queries.ts

import prisma from "@/lib/prisma";
import type { Project as PrismaProject } from "@/lib/generated/prisma/client";

/**
 * Récupère tous les projets d'une équipe donnée, triés par ordre d'affichage.
 * @param teamId - Identifiant de l'équipe
 * @returns Liste des projets (PrismaProject[])
 */
export async function getProjectsByTeam(
  teamId: string,
): Promise<PrismaProject[]> {
  return prisma.project.findMany({
    where: { teamId },
    orderBy: { displayOrder: "asc" },
  });
}

/**
 * Récupère un projet par son ID, en vérifiant qu'il appartient bien à l'équipe.
 * @param id - Identifiant du projet
 * @param teamId - Identifiant de l'équipe (pour sécuriser l'accès)
 * @returns Le projet trouvé ou null
 */
export async function getProjectById(
  id: string,
  teamId: string,
): Promise<PrismaProject | null> {
  return prisma.project.findFirst({
    where: { id, teamId },
  });
}
