// features/epic/data/queries.ts

import prisma from "@/lib/prisma";
import type { Epic as PrismaEpic } from "@/lib/generated/prisma/client";

export async function getEpicsByProject(
  projectId: string,
): Promise<PrismaEpic[]> {
  return prisma.epic.findMany({
    where: { projectId },
    orderBy: { displayOrder: "asc" },
  });
}

export async function getEpicById(
  id: string,
  projectId: string,
): Promise<PrismaEpic | null> {
  return prisma.epic.findFirst({
    where: { id, projectId },
  });
}
