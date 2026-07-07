//

/*
 path: "features/team/data/mutations.ts",
    displayOrder: 9,
    role: "Mutations Prisma (écriture) - couche d'accès aux données",
    responsibilities: [
      "createTeam(data, workspaceId, creatorId) — calcule displayOrder = max(displayOrder du workspace) + 1",
      "updateTeam(id, workspaceId, data) — vérifie l'appartenance (findFirst) avant update ; si data.parentId est fourni, appelle assertNoCycle pour empêcher qu'une équipe devienne son propre ancêtre",
      "deleteTeam(id, workspaceId) — vérifie l'appartenance avant delete",
      "reorderTeams(workspaceId, orderedIds: string[]) — transaction Prisma qui met à jour displayOrder = index pour chaque id, scopée au workspaceId",
      "assertNoCycle(teamId, newParentId) — fonction privée (non exportée), remonte la chaîne des parents et lève une erreur si teamId est retrouvé dans cette chaîne",
    ],
    fonctionnement:
      "Fonctions async pures, sans auth() ni revalidatePath(). Chaque fonction reçoit workspaceId explicitement pour garantir l'isolation multi-tenant au niveau de la donnée elle-même, pas seulement au niveau de l'action.",
    useby: [
      "actions/team/createTeam.ts",
      "actions/team/updateTeam.ts",
      "actions/team/deleteTeam.ts",
      "actions/team/reorderTeams.ts",
    ],
    props: ["Aucune"],
    imports: ["prisma (@/lib/prisma)", "TeamFormValues (../team.types)"],
    exports: ["createTeam", "updateTeam", "deleteTeam", "reorderTeams"],
    sideEffects: ["Écriture en base : create/update/delete/transaction"],
    status: "to-dev",
    note: "assertNoCycle est indispensable dès que parentId est modifiable : sans elle, un update malformé peut créer une boucle A→B→A qui casse tout affichage arborescent et toute requête récursive.",
    type: "server",
    why: "Séparer la logique d'écriture de la logique métier. Réutilisable hors Server Actions (scripts, tests).",
    dependsOn: ["lib/prisma.ts"],
    testStrategy:
      "Tester chaque mutation avec une base de test : vérifier création/modification/suppression, la transaction reorderTeams, et qu'un cycle de hiérarchie est bien rejeté.",
    exampleCode: `
import prisma from "@/lib/prisma";
import type { TeamFormValues } from "../team.types";

export async function createTeam(data: TeamFormValues, workspaceId: string, creatorId: string) {
  const last = await prisma.team.findFirst({
    where: { workspaceId },
    orderBy: { displayOrder: "desc" },
    select: { displayOrder: true },
  });
  return prisma.team.create({
    data: { ...data, workspaceId, creatorId, displayOrder: (last?.displayOrder ?? -1) + 1 },
  });
}

export async function updateTeam(id: string, workspaceId: string, data: Partial<TeamFormValues>) {
  const existing = await prisma.team.findFirst({ where: { id, workspaceId } });
  if (!existing) throw new Error("Team not found in this workspace");

  if (data.parentId) await assertNoCycle(id, data.parentId);

  return prisma.team.update({ where: { id }, data });
}

export async function deleteTeam(id: string, workspaceId: string) {
  const existing = await prisma.team.findFirst({ where: { id, workspaceId } });
  if (!existing) throw new Error("Team not found in this workspace");
  return prisma.team.delete({ where: { id } });
}

export async function reorderTeams(workspaceId: string, orderedIds: string[]) {
  return prisma.$transaction(
    orderedIds.map((id, index) =>
      prisma.team.update({
        where: { id, workspaceId },
        data: { displayOrder: index },
      })
    )
  );
} 

async function assertNoCycle(teamId: string, newParentId: string) {
  let current: string | null = newParentId;
  while (current) {
    if (current === teamId) throw new Error("Cycle de hiérarchie détecté");
    const parent = await prisma.team.findUnique({
      where: { id: current },
      select: { parentId: true },
    });
    current = parent?.parentId ?? null;
  }
}
`.trim(),
*/
// features/team/data/mutations.ts
// features/team/data/mutations.ts

import prisma from "@/lib/prisma";
import type { TeamFormValues } from "../team.types";
import { slugify } from "@/lib/utils/slugify"; // ✅ IMPORT AJOUTÉ

export async function createTeam(
  data: TeamFormValues,
  workspaceId: string,
  creatorId: string,
) {
  const last = await prisma.team.findFirst({
    where: { workspaceId },
    orderBy: { displayOrder: "desc" },
    select: { displayOrder: true },
  });
  const displayOrder = (last?.displayOrder ?? -1) + 1;

  return prisma.team.create({
    data: {
      name: data.name,
      slug: slugify(data.name), // ✅ UTILISATION CORRECTE
      description: data.description,
      logo: data.logo,
      color: data.color,
      icon: data.icon,
      parentId: data.parentId,
      displayOrder,
      workspaceId,
      creatorId,
      isActive: data.isActive ?? true,
    },
  });
}

export async function updateTeam(
  id: string,
  workspaceId: string,
  data: Partial<TeamFormValues>,
) {
  const existing = await prisma.team.findFirst({
    where: { id, workspaceId },
  });
  if (!existing) {
    throw new Error("Team not found in this workspace");
  }

  if (data.parentId !== undefined && data.parentId !== null) {
    await assertNoCycle(id, data.parentId);
  }

  return prisma.team.update({
    where: { id },
    data: {
      name: data.name,
      description: data.description,
      logo: data.logo,
      color: data.color,
      icon: data.icon,
      parentId: data.parentId,
      isActive: data.isActive,
    },
  });
}

export async function deleteTeam(id: string, workspaceId: string) {
  const existing = await prisma.team.findFirst({
    where: { id, workspaceId },
  });
  if (!existing) {
    throw new Error("Team not found in this workspace");
  }
  return prisma.team.delete({ where: { id } });
}

export async function reorderTeams(workspaceId: string, orderedIds: string[]) {
  return prisma.$transaction(
    orderedIds.map((id, index) =>
      prisma.team.update({
        where: { id, workspaceId },
        data: { displayOrder: index },
      }),
    ),
  );
}

// Fonction privée : vérifie qu'assigner un nouveau parent ne crée pas un cycle
async function assertNoCycle(teamId: string, newParentId: string) {
  let current: string | null = newParentId;
  while (current) {
    if (current === teamId) {
      throw new Error("Cycle de hiérarchie détecté");
    }
    const parent: { parentId: string | null } | null =
      await prisma.team.findUnique({
        where: { id: current },
        select: { parentId: true },
      });
    current = parent?.parentId ?? null;
  }
}
