// src/features/teams/actions/team-actions.ts
"use server";

import { z } from "zod";
import { actionClient } from "@/lib/safe-action"; // Ton client safe-action
import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { auth } from "@/lib/auth/auth"; // Ton instance Better Auth

// --- Schémas de validation ---
const teamTypeSchema = z.enum([
  "WORKSPACE",
  "ORGANIZATION",
  "TEAMORGANIC",
  "TEAMFuNCTIONAL",
]);

const saveSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(2, "Le nom doit contenir au moins 2 caractères."),
  slug: z
    .string()
    .min(2)
    .regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      "Slug invalide (minuscules et tirets).",
    ),
  description: z.string().optional().nullable(),
  teamType: teamTypeSchema,
});

// --- Action Créer / Éditer ---
export const saveTeam = actionClient
  .schema(saveSchema)
  .action(async ({ parsedInput }) => {
    const { id, ...data } = parsedInput;

    try {
      if (id) {
        // ÉDITION
        await prisma.team.update({
          where: { id },
          data,
        });
      } else {
        // CRÉATION : On doit récupérer l'utilisateur connecté pour le creatorId
        const session = await auth.api.getSession({ headers: await headers() });
        if (!session?.user?.id) throw new Error("Non autorisé");

        await prisma.team.create({
          data: {
            ...data,
            creatorId: session.user.id,
          },
        });
      }
      revalidatePath("/teams");
      return { success: true };
    } catch (error: any) {
      // Gestion du slug unique
      if (error.code === "P2002") {
        return {
          success: false,
          error: "Ce slug est déjà utilisé. Choisis-en un autre.",
        };
      }
      return {
        success: false,
        error: "Une erreur est survenue lors de la sauvegarde.",
      };
    }
  });

// --- Action Supprimer ---
const deleteSchema = z.object({ id: z.string() });

export const deleteTeam = actionClient
  .schema(deleteSchema)
  .action(async ({ parsedInput }) => {
    try {
      await prisma.team.delete({ where: { id: parsedInput.id } });
      revalidatePath("/teams");
      return { success: true };
    } catch (error) {
      return { success: false, error: "Erreur lors de la suppression." };
    }
  });

// --- Action Réordonner (DnD & Flèches) ---
const reorderSchema = z.object({
  items: z.array(
    z.object({
      id: z.string(),
      displayOrder: z.number(),
    }),
  ),
});

export const reorderTeams = actionClient
  .schema(reorderSchema)
  .action(async ({ parsedInput }) => {
    try {
      await prisma.$transaction(
        parsedInput.items.map((item) =>
          prisma.team.update({
            where: { id: item.id },
            data: { displayOrder: item.displayOrder },
          }),
        ),
      );
      return { success: true };
    } catch (error) {
      return { success: false, error: "Erreur lors de la réorganisation." };
    }
  });
