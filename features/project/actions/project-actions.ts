"use server";

import { createSafeActionClient } from "next-safe-action";
import { z } from "zod";
import prisma from "@/lib/prisma";
import { getConnectedUser } from "@/utils/GetConnectedUser";

// 1. Initialisation du client Safe Action
const actionClient = createSafeActionClient();

// 2. Helper pour générer un slug (si non fourni par le front)
const generateSlug = (text: string) =>
  text
    .toString()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]+/g, "");

// ==========================================
// SCHÉMAS DE VALIDATION ZOD
// ==========================================

const createProjectSchema = z.object({
  name: z.string().min(1, "Le nom est requis"),
  description: z.string().optional().nullable(),
  teamId: z.string().min(1, "La team est requise"),
  status: z.enum(["DRAFT", "ACTIVE", "ARCHIVED"]).optional().default("DRAFT"),
  slug: z.string().optional(), // Sera généré si vide
});

const updateProjectSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1).optional(),
  description: z.string().optional().nullable(),
  teamId: z.string().min(1).optional(),
  status: z.enum(["DRAFT", "ACTIVE", "ARCHIVED"]).optional(),
  isActive: z.boolean().optional(),
  displayOrder: z.number().optional(),
});

const deleteProjectSchema = z.object({
  id: z.string().min(1),
});

// Schéma pour le Drag & Drop (réordonnancement)
const reorderProjectsSchema = z.object({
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

export const createProject = actionClient
  .schema(createProjectSchema)
  .action(async ({ parsedInput }) => {
    try {
      const user = await getConnectedUser();
      if (!user) {
        throw new Error("Vous devez être connecté pour créer un projet.");
      }

      const slug = parsedInput.slug
        ? generateSlug(parsedInput.slug)
        : generateSlug(parsedInput.name);

      const project = await prisma.project.create({
        data: {
          name: parsedInput.name,
          description: parsedInput.description,
          teamId: parsedInput.teamId,
          creatorId: user.id, // Lié à l'utilisateur connecté (Requis par le schéma)
          status: parsedInput.status,
          slug: slug,
          displayOrder: 0, // Par défaut, sera mis à jour par le DnD
        },
      });

      return { success: true, project };
    } catch (error) {
      console.error("Erreur lors de la création du projet:", error);
      return { success: false, error: "Impossible de créer le projet." };
    }
  });

export const updateProject = actionClient
  .schema(updateProjectSchema)
  .action(async ({ parsedInput }) => {
    try {
      const user = await getConnectedUser();
      if (!user) {
        throw new Error("Non autorisé.");
      }

      const { id, ...data } = parsedInput;

      const updatedProject = await prisma.project.update({
        where: { id },
        data: {
          ...data,
          // On régénère le slug si le nom change et que le slug n'est pas explicitement fourni
          slug: data.name ? generateSlug(data.name) : undefined,
        },
      });

      return { success: true, project: updatedProject };
    } catch (error) {
      console.error("Erreur lors de la mise à jour:", error);
      return {
        success: false,
        error: "Impossible de mettre à jour le projet.",
      };
    }
  });

export const deleteProject = actionClient
  .schema(deleteProjectSchema)
  .action(async ({ parsedInput }) => {
    try {
      const user = await getConnectedUser();
      if (!user) {
        throw new Error("Non autorisé.");
      }

      await prisma.project.delete({
        where: { id: parsedInput.id },
      });

      return { success: true };
    } catch (error) {
      console.error("Erreur lors de la suppression:", error);
      return { success: false, error: "Impossible de supprimer le projet." };
    }
  });

// Action spécifique pour le Drag & Drop (mise à jour de l'ordre)
export const reorderProjects = actionClient
  .schema(reorderProjectsSchema)
  .action(async ({ parsedInput }) => {
    try {
      const user = await getConnectedUser();
      if (!user) {
        throw new Error("Non autorisé.");
      }

      // Utilisation d'une transaction Prisma pour mettre à jour tous les ordres rapidement
      const updatePromises = parsedInput.items.map((item) =>
        prisma.project.update({
          where: { id: item.id },
          data: { displayOrder: item.displayOrder },
        }),
      );

      await prisma.$transaction(updatePromises);

      return { success: true };
    } catch (error) {
      console.error("Erreur lors de la réorganisation:", error);
      return {
        success: false,
        error: "Impossible de réorganiser les projets.",
      };
    }
  });
