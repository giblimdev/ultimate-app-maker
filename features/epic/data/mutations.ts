// features/epic/data/mutations.ts

import prisma from "@/lib/prisma";
import type { ProjectStatus as PrismaProjectStatus } from "@/lib/generated/prisma/client"; // ✅ Import du bon type
import type { EpicFormValues } from "../epic.types";

/**
 * Crée un nouvel epic dans un projet.
 * Calcule automatiquement displayOrder = max(displayOrder du projet) + 1.
 * @param data - Les valeurs du formulaire (déjà mappées et validées)
 * @param projectId - Identifiant du projet parent
 * @param creatorId - Identifiant de l'utilisateur créateur
 * @returns L'epic créé (PrismaEpic)
 */
export async function createEpic(
  data: EpicFormValues,
  projectId: string,
  creatorId: string,
) {
  const last = await prisma.epic.findFirst({
    where: { projectId },
    orderBy: { displayOrder: "desc" },
    select: { displayOrder: true },
  });
  const displayOrder = (last?.displayOrder ?? -1) + 1;

  return prisma.epic.create({
    data: {
      name: data.name,
      slug: data.slug,
      description: data.description,
      status: data.status as PrismaProjectStatus, // ✅ cast vers ProjectStatus
      isActive: data.isActive,
      displayOrder,
      projectId,
      creatorId,
    },
  });
}

/**
 * Met à jour un epic existant.
 * Vérifie d'abord que l'epic appartient bien au projet.
 * @param id - Identifiant de l'epic
 * @param projectId - Identifiant du projet (pour sécuriser l'accès)
 * @param data - Données partielles à mettre à jour
 * @returns L'epic mis à jour (PrismaEpic)
 * @throws Error si l'epic n'existe pas dans le projet
 */
export async function updateEpic(
  id: string,
  projectId: string,
  data: Partial<EpicFormValues>,
) {
  const existing = await prisma.epic.findFirst({
    where: { id, projectId },
  });
  if (!existing) {
    throw new Error("Epic not found in this project");
  }

  return prisma.epic.update({
    where: { id },
    data: {
      name: data.name,
      slug: data.slug,
      description: data.description,
      status: data.status as PrismaProjectStatus | undefined, // ✅ cast vers ProjectStatus
      isActive: data.isActive,
    },
  });
}

/**
 * Supprime un epic.
 * Vérifie que l'epic appartient bien au projet.
 * @param id - Identifiant de l'epic
 * @param projectId - Identifiant du projet
 * @returns L'epic supprimé (PrismaEpic)
 * @throws Error si l'epic n'existe pas dans le projet
 */
export async function deleteEpic(id: string, projectId: string) {
  const existing = await prisma.epic.findFirst({
    where: { id, projectId },
  });
  if (!existing) {
    throw new Error("Epic not found in this project");
  }
  return prisma.epic.delete({
    where: { id },
  });
}

/**
 * Réordonne les epics d'un projet.
 * Met à jour displayOrder de chaque epic selon l'ordre fourni.
 * Exécute une transaction pour garantir l'atomicité.
 * @param projectId - Identifiant du projet
 * @param orderedIds - Liste des identifiants dans l'ordre souhaité
 * @returns Résultat de la transaction (tableau des epics mis à jour)
 */
export async function reorderEpics(projectId: string, orderedIds: string[]) {
  return prisma.$transaction(
    orderedIds.map((id, index) =>
      prisma.epic.update({
        where: { id, projectId },
        data: { displayOrder: index },
      }),
    ),
  );
}
