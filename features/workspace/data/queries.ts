//@/features / workspace /data / queries.ts;
/* 
path: "features/workspace/data/queries.ts",
    displayOrder: 8,
    role: "Requêtes Prisma (lecture)",
    responsibilities: [
      "getWorkspacesByUser(userId): Promise<Workspace[]> — triés par `order` ASC",
      "getWorkspaceById(id, userId): Promise<Workspace | null> — vérifie l'appartenance",
    ],
    fonctionnement:
      "Appels directs prisma.workspace.findMany / findFirst. Aucune vérification d'auth ici (déléguée à la couche action) mais le filtre userId est TOUJOURS appliqué dans la requête elle-même, pas seulement dans l'action.",
    useby: ["actions/workspace/getWorkspaces.ts"],
    props: ["Aucune (fonctions)"],
    imports: ["prisma"],
    sideEffects: [],
    status: "a_creer",
    note: "Le user ne peut voir que ses workspaces : filtre where: { userId } obligatoire dans chaque requête.",
    type: "server",
    */
// features/workspace/data/queries.ts

import prisma from "@/lib/prisma"; // Assurez-vous que @/lib/prisma exporte bien prisma par défaut
import type { Workspace as PrismaWorkspace } from "@/lib/generated/prisma/client"; // Type Prisma direct

/**
 * Requêtes Prisma pour le module Workspace (lecture).
 * Toutes les requêtes incluent un filtre userId pour garantir l'isolation des données.
 * L'authentification est vérifiée dans la couche actions (server actions), pas ici.
 */

/**
 * Récupère tous les workspaces d'un utilisateur, triés par displayOrder.
 * @param userId - Identifiant de l'utilisateur
 * @returns Liste des workspaces (objet Prisma brut)
 */
export async function getWorkspacesByUser(
  userId: string,
): Promise<PrismaWorkspace[]> {
  return prisma.workspace.findMany({
    where: { userId },
    orderBy: { displayOrder: "asc" },
  });
}

/**
 * Récupère un workspace spécifique en vérifiant l'appartenance à l'utilisateur.
 * @param id - Identifiant du workspace
 * @param userId - Identifiant de l'utilisateur (pour l'isolation)
 * @returns Le workspace trouvé, ou null si non trouvé / non autorisé
 */
export async function getWorkspaceById(
  id: string,
  userId: string,
): Promise<PrismaWorkspace | null> {
  return prisma.workspace.findFirst({
    where: {
      id,
      userId,
    },
  });
}
