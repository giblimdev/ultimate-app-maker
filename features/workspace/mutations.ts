//
/*

path: "features/workspace/server/mutations.ts",
    displayOrder: 9,
    role: "Mutations Prisma (écriture)",
    responsibilities: [
      "createWorkspace(data, userId)",
      "updateWorkspace(id, userId, data)",
      "deleteWorkspace(id, userId)",
      "reorderWorkspaces(userId, orderedIds: string[]) -> transaction prisma.$transaction",
    ],
    fonctionnement:
      "Fonctions pures côté Prisma, sans auth() ni revalidatePath (ces responsabilités restent dans actions/). Chaque fonction reçoit userId explicitement et l'inclut dans son `where` pour empêcher la modification du workspace d'un autre utilisateur.",
    useby: [
      "actions/workspace/createWorkspace.ts",
      "actions/workspace/updateWorkspace.ts",
      "actions/workspace/deleteWorkspace.ts",
      "actions/workspace/reorderWorkspaces.ts",
    ],
    props: ["Aucune (fonctions)"],
    imports: ["prisma"],
    exports: [""],

    sideEffects: [],
    status: "to-dev",
    note: "Séparation justifiée je veux réutiliser ces mutations hors Server Action (script de seed, job cron, test unitaire sans mocker auth()). Si aucun de ces cas n'est prévu, tu peux fusionner ce fichier directement dans actions/workspace/*.ts — À TRANCHER PAR TOI, pas une hallucination de ma part.",
    type: "server",
    */
// features/workspace/data/mutations.ts

import prisma from "@/lib/prisma";
import type { Workspace as PrismaWorkspace } from "@/lib/generated/prisma/client";

export type CreateWorkspaceData = {
  name: string;
  slug: string;
  description?: string | null;
  logo?: string | null;
  isActive: boolean;
  displayOrder?: number;
};

export type UpdateWorkspaceData = Partial<CreateWorkspaceData>;

export async function createWorkspace(
  data: CreateWorkspaceData,
  userId: string,
): Promise<PrismaWorkspace> {
  const maxOrder = await prisma.workspace.aggregate({
    where: { userId },
    _max: { displayOrder: true },
  });
  const displayOrder =
    data.displayOrder ?? (maxOrder._max.displayOrder ?? 0) + 1;
  return prisma.workspace.create({
    data: {
      name: data.name,
      slug: data.slug,
      description: data.description,
      logo: data.logo,
      isActive: data.isActive ?? true,
      displayOrder,
      userId,
    },
  });
}

// ⚠️ ICI LA CORRECTION : data est de type UpdateWorkspaceData (partiel)
export async function updateWorkspace(
  id: string,
  userId: string,
  data: UpdateWorkspaceData, // <-- type partiel
): Promise<PrismaWorkspace | null> {
  return prisma.workspace.update({
    where: { id, userId },
    data,
  });
}

export async function deleteWorkspace(
  id: string,
  userId: string,
): Promise<PrismaWorkspace | null> {
  return prisma.workspace.delete({
    where: { id, userId },
  });
}

export async function reorderWorkspaces(
  userId: string,
  orderedIds: string[],
): Promise<number> {
  const existingWorkspaces = await prisma.workspace.findMany({
    where: { userId, id: { in: orderedIds } },
    select: { id: true },
  });
  const existingIds = new Set(existingWorkspaces.map((w) => w.id));
  const allExist = orderedIds.every((id) => existingIds.has(id));
  if (!allExist) {
    throw new Error(
      "Certains workspaces n'existent pas ou n'appartiennent pas à l'utilisateur",
    );
  }
  const updates = orderedIds.map((id, index) =>
    prisma.workspace.update({
      where: { id, userId },
      data: { displayOrder: index },
    }),
  );
  const results = await prisma.$transaction(updates);
  return results.length;
}
