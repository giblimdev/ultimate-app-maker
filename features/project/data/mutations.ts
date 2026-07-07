//

/*
path: "features/project/data/mutations.ts",
    displayOrder: 9,
    role: "Mutations Prisma (écriture) - couche d'accès aux données",
    responsibilities: [
      "createProject(data, teamId, creatorId) — calcule displayOrder = max(displayOrder de l'équipe) + 1",
      "updateProject(id, teamId, data) — vérifie l'appartenance avant update",
      "deleteProject(id, teamId) — vérifie l'appartenance avant delete",
      "reorderProjects(teamId, orderedIds: string[]) — transaction Prisma met à jour displayOrder = index",
    ],
    fonctionnement:
      "Fonctions async pures, sans auth() ni revalidatePath(). Chaque fonction reçoit teamId explicitement.",
    useby: [
      "actions/project/createProject.ts",
      "actions/project/updateProject.ts",
      "actions/project/deleteProject.ts",
      "actions/project/reorderProjects.ts",
    ],
    props: ["Aucune"],
    imports: ["prisma (@/lib/prisma)", "ProjectFormValues (../project.types)"],
    exports: ["createProject", "updateProject", "deleteProject", "reorderProjects"],
    sideEffects: ["Écriture base"],
    status: "to-dev",
    note: "Le displayOrder est calculé à la création.",
    type: "server",
    why: "Réutilisable hors Server Actions.",
    dependsOn: ["lib/prisma.ts"],
    testStrategy: "Tester chaque mutation et la transaction reorder.",
*/
// features/project/data/mutations.ts
// features/project/data/mutations.ts

import prisma from "@/lib/prisma";
import type { ProjectStatus as PrismaProjectStatus } from "@/lib/generated/prisma/client";
import type { ProjectFormValues } from "../project.types";

/**
 * Crée un nouveau projet dans une équipe.
 * Calcule automatiquement displayOrder = max(displayOrder de l'équipe) + 1.
 * @param data - Les valeurs du formulaire (déjà mappées et validées)
 * @param teamId - Identifiant de l'équipe parente
 * @param creatorId - Identifiant de l'utilisateur créateur
 * @returns Le projet créé (PrismaProject)
 */
export async function createProject(
  data: ProjectFormValues,
  teamId: string,
  creatorId: string,
) {
  // Récupérer le displayOrder maximum actuel pour cette équipe
  const last = await prisma.project.findFirst({
    where: { teamId },
    orderBy: { displayOrder: "desc" },
    select: { displayOrder: true },
  });
  const displayOrder = (last?.displayOrder ?? -1) + 1;

  return prisma.project.create({
    data: {
      name: data.name,
      slug: data.slug,
      description: data.description,
      status: data.status as PrismaProjectStatus,
      isActive: data.isActive,
      displayOrder,
      teamId,
      creatorId,
    },
  });
}

/**
 * Met à jour un projet existant.
 * Vérifie d'abord que le projet appartient bien à l'équipe.
 * @param id - Identifiant du projet
 * @param teamId - Identifiant de l'équipe (pour sécuriser l'accès)
 * @param data - Données partielles à mettre à jour (provenant de UpdateProjectSchema)
 * @returns Le projet mis à jour (PrismaProject)
 * @throws Error si le projet n'existe pas dans l'équipe
 */
export async function updateProject(
  id: string,
  teamId: string,
  data: Partial<ProjectFormValues>,
) {
  // Vérifier l'appartenance
  const existing = await prisma.project.findFirst({
    where: { id, teamId },
  });
  if (!existing) {
    throw new Error("Project not found in this team");
  }

  return prisma.project.update({
    where: { id },
    data: {
      name: data.name,
      slug: data.slug,
      description: data.description,
      status: data.status as PrismaProjectStatus | undefined,
      isActive: data.isActive,
      // displayOrder n'est pas mis à jour ici (géré par reorder)
    },
  });
}

/**
 * Supprime un projet.
 * Vérifie que le projet appartient bien à l'équipe.
 * @param id - Identifiant du projet
 * @param teamId - Identifiant de l'équipe
 * @returns Le projet supprimé (PrismaProject)
 * @throws Error si le projet n'existe pas dans l'équipe
 */
export async function deleteProject(id: string, teamId: string) {
  const existing = await prisma.project.findFirst({
    where: { id, teamId },
  });
  if (!existing) {
    throw new Error("Project not found in this team");
  }
  return prisma.project.delete({
    where: { id },
  });
}

/**
 * Réordonne les projets d'une équipe.
 * Met à jour displayOrder de chaque projet selon l'ordre fourni.
 * Exécute une transaction pour garantir l'atomicité.
 * @param teamId - Identifiant de l'équipe
 * @param orderedIds - Liste des identifiants dans l'ordre souhaité
 * @returns Résultat de la transaction (tableau des projets mis à jour)
 * @throws Error si un identifiant n'appartient pas à l'équipe (Prisma rejettera la mise à jour)
 */
export async function reorderProjects(teamId: string, orderedIds: string[]) {
  return prisma.$transaction(
    orderedIds.map((id, index) =>
      prisma.project.update({
        where: { id, teamId },
        data: { displayOrder: index },
      }),
    ),
  );
}
