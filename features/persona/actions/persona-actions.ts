//@/src/features/persona/actions/persona-actions.ts

/*


*/

"use server";

import { createSafeActionClient } from "next-safe-action";
import { z } from "zod";
import prisma from "@/lib/prisma";
import { getConnectedUser } from "@/utils/GetConnectedUser";

const actionClient = createSafeActionClient();

// ==========================================
// SCHÉMAS DE VALIDATION ZOD
// ==========================================

const createPersonaSchema = z.object({
  role: z.string().min(1, "Le rôle est requis"),
  besoins: z.array(z.string()).optional().default([]), // Tableau de besoins
  projectId: z.string().min(1, "Le projet est requis"),
  isActive: z.boolean().optional().default(true),
});

const updatePersonaSchema = z.object({
  id: z.string().min(1),
  role: z.string().min(1).optional(),
  besoins: z.array(z.string()).optional(),
  isActive: z.boolean().optional(),
  displayOrder: z.number().optional(),
});

const deletePersonaSchema = z.object({
  id: z.string().min(1),
});

const reorderPersonasSchema = z.object({
  items: z.array(
    z.object({
      id: z.string(),
      displayOrder: z.number(),
    }),
  ),
});

// ==========================================
// ACTIONS
// ==========================================

export const createPersona = actionClient
  .schema(createPersonaSchema)
  .action(async ({ parsedInput }) => {
    try {
      const user = await getConnectedUser();
      if (!user) {
        throw new Error("Vous devez être connecté pour créer un persona.");
      }

      const persona = await prisma.persona.create({
        data: {
          role: parsedInput.role,
          besoins: parsedInput.besoins,
          projectId: parsedInput.projectId,
          creatorId: user.id, // Assignation automatique du créateur
          isActive: parsedInput.isActive,
          displayOrder: 0, // Par défaut, sera mis à jour par le DnD si tu l'implémentes
        },
      });

      return { success: true, persona };
    } catch (error) {
      console.error("Erreur lors de la création du persona:", error);
      return { success: false, error: "Impossible de créer le persona." };
    }
  });

export const updatePersona = actionClient
  .schema(updatePersonaSchema)
  .action(async ({ parsedInput }) => {
    try {
      const user = await getConnectedUser();
      if (!user) {
        throw new Error("Non autorisé.");
      }

      const { id, ...data } = parsedInput;

      const updatedPersona = await prisma.persona.update({
        where: { id },
        data: {
          // On ne met à jour que les champs fournis
          ...data,
        },
      });

      return { success: true, persona: updatedPersona };
    } catch (error) {
      console.error("Erreur lors de la mise à jour du persona:", error);
      return {
        success: false,
        error: "Impossible de mettre à jour le persona.",
      };
    }
  });

export const deletePersona = actionClient
  .schema(deletePersonaSchema)
  .action(async ({ parsedInput }) => {
    try {
      const user = await getConnectedUser();
      if (!user) {
        throw new Error("Non autorisé.");
      }

      await prisma.persona.delete({
        where: { id: parsedInput.id },
      });

      return { success: true };
    } catch (error) {
      console.error("Erreur lors de la suppression du persona:", error);
      return { success: false, error: "Impossible de supprimer le persona." };
    }
  });

// Action spécifique pour le Drag & Drop (mise à jour de l'ordre)
export const reorderPersonas = actionClient
  .schema(reorderPersonasSchema)
  .action(async ({ parsedInput }) => {
    try {
      const user = await getConnectedUser();
      if (!user) {
        throw new Error("Non autorisé.");
      }

      const updatePromises = parsedInput.items.map((item) =>
        prisma.persona.update({
          where: { id: item.id },
          data: { displayOrder: item.displayOrder },
        }),
      );

      await prisma.$transaction(updatePromises);

      return { success: true };
    } catch (error) {
      console.error("Erreur lors de la réorganisation des personas:", error);
      return {
        success: false,
        error: "Impossible de réorganiser les personas.",
      };
    }
  });
