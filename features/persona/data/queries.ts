//

/*

*/

import prisma from "@/lib/prisma";
import { Persona as PrismaPersona } from "@/lib/generated/prisma/client";

export async function getPersonasByProject(
  projectId: string,
): Promise<PrismaPersona[]> {
  return prisma.persona.findMany({
    where: { projectId },
    orderBy: { displayOrder: "asc" },
  });
}

export async function getPersonaById(
  id: string,
  projectId: string,
): Promise<PrismaPersona | null> {
  return prisma.persona.findFirst({
    where: { id, projectId },
  });
}
/*
 
*/
