import prisma from "@/lib/prisma";
import { PersonaFormValues } from "../persona.types";

export async function createPersona(
  data: PersonaFormValues,
  projectId: string,
  creatorId: string,
) {
  // Calcul du displayOrder
  const maxOrder = await prisma.persona.aggregate({
    where: { projectId },
    _max: { displayOrder: true },
  });
  const displayOrder = (maxOrder._max.displayOrder ?? -1) + 1;

  return prisma.persona.create({
    data: {
      name: data.name,
      slug: data.slug,
      description: data.description,
      isActive: data.isActive ?? true,
      displayOrder,
      projectId,
      creatorId,
    },
  });
}

export async function updatePersona(
  id: string,
  projectId: string,
  data: Partial<PersonaFormValues>,
) {
  // Vérifier l'appartenance
  const existing = await prisma.persona.findFirst({
    where: { id, projectId },
  });
  if (!existing)
    throw new Error("Persona non trouvé ou n'appartient pas au projet");

  return prisma.persona.update({
    where: { id },
    data: {
      name: data.name,
      slug: data.slug,
      description: data.description,
      isActive: data.isActive,
    },
  });
}

export async function deletePersona(id: string, projectId: string) {
  const existing = await prisma.persona.findFirst({
    where: { id, projectId },
  });
  if (!existing)
    throw new Error("Persona non trouvé ou n'appartient pas au projet");

  return prisma.persona.delete({ where: { id } });
}

export async function reorderPersonas(projectId: string, orderedIds: string[]) {
  // Transaction pour mettre à jour displayOrder
  await prisma.$transaction(
    orderedIds.map((id, index) =>
      prisma.persona.update({
        where: { id },
        data: { displayOrder: index },
      }),
    ),
  );
}
