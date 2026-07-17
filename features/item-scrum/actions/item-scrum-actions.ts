"use server";

import { createSafeActionClient } from "next-safe-action";
import { z } from "zod";
import prisma from "@/lib/prisma";
import { getConnectedUser } from "@/utils/GetConnectedUser";

const actionClient = createSafeActionClient();

// ==========================================
// SCHÉMAS DE VALIDATION ZOD
// ==========================================

const createItemSchema = z.object({
  name: z.string().min(1),
  type: z.enum(["TYPE", "EPIC", "USERSTORY", "TASK"]),
  projectId: z.string().min(1),
  parentId: z.string().optional().nullable(),
  status: z.string().optional().default("TODO"),
  priority: z.enum(["LOW", "MEDIUM", "HIGH", "CRITICAL"]).optional().nullable(),
});

const updateItemStatusSchema = z.object({
  id: z.string().min(1),
  status: z.string(), // "TODO", "IN_PROGRESS", "REVIEW", "DONE"
});

const updateItemParentSchema = z.object({
  itemId: z.string().min(1),
  newParentId: z.string().nullable(), // null si on veut le transformer en Epic (racine)
});

// Nouveau schéma pour la mise à jour générale
const updateItemSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1).optional(),
  description: z.string().optional().nullable(),
  priority: z.enum(["LOW", "MEDIUM", "HIGH", "CRITICAL"]).optional().nullable(),
  status: z.string().optional(),
});

// Nouveau schéma pour la suppression
const deleteItemSchema = z.object({
  id: z.string().min(1),
});

// ==========================================
// ACTIONS
// ==========================================

// --- CREATE ---
export const createItemScrum = actionClient
  .schema(createItemSchema)
  .action(async ({ parsedInput }) => {
    try {
      const user = await getConnectedUser();
      if (!user) throw new Error("Non autorisé");

      const slug = parsedInput.name
        .toLowerCase()
        .replace(/\s+/g, "-")
        .slice(0, 40);

      const item = await prisma.itemScrum.create({
        data: {
          ...parsedInput,
          slug,
          creatorId: user.id,
        },
      });

      return { success: true, item };
    } catch (error) {
      console.error(error);
      return { success: false, error: "Impossible de créer l'item." };
    }
  });

// --- UPDATE (Statut spécifique pour le Kanban) ---
export const updateItemStatus = actionClient
  .schema(updateItemStatusSchema)
  .action(async ({ parsedInput }) => {
    try {
      const user = await getConnectedUser();
      if (!user) throw new Error("Non autorisé");

      const updatedItem = await prisma.itemScrum.update({
        where: { id: parsedInput.id },
        data: { status: parsedInput.status },
      });

      return { success: true, item: updatedItem };
    } catch (error) {
      console.error(error);
      return {
        success: false,
        error: "Impossible de mettre à jour le statut.",
      };
    }
  });

// --- UPDATE (Parent spécifique pour le DnD Hiérarchique) ---
export const updateItemParent = actionClient
  .schema(updateItemParentSchema)
  .action(async ({ parsedInput }) => {
    try {
      const user = await getConnectedUser();
      if (!user) throw new Error("Non autorisé");

      const { itemId, newParentId } = parsedInput;

      if (!newParentId) {
        const updated = await prisma.itemScrum.update({
          where: { id: itemId },
          data: {
            parentId: null,
            type: "EPIC", // S'il n'a pas de parent, c'est forcément un Epic
          },
        });
        return { success: true, item: updated };
      }

      const parentItem = await prisma.itemScrum.findUnique({
        where: { id: newParentId },
      });

      if (!parentItem) throw new Error("Parent introuvable");

      let newType: "USERSTORY" | "TASK";
      if (parentItem.type === "EPIC") {
        newType = "USERSTORY";
      } else {
        newType = "TASK";
      }

      const updated = await prisma.itemScrum.update({
        where: { id: itemId },
        data: {
          parentId: newParentId,
          type: newType,
        },
      });

      return { success: true, item: updated };
    } catch (error) {
      console.error(error);
      return { success: false, error: "Impossible de déplacer l'item." };
    }
  });

// --- UPDATE (Général : Nom, Description, Priorité) ---
export const updateItemScrum = actionClient
  .schema(updateItemSchema)
  .action(async ({ parsedInput }) => {
    try {
      const user = await getConnectedUser();
      if (!user) throw new Error("Non autorisé");

      const { id, ...data } = parsedInput;

      // Si le nom change, on régénère le slug
      let updateData: any = { ...data };
      if (data.name) {
        updateData.slug = data.name
          .toLowerCase()
          .replace(/\s+/g, "-")
          .slice(0, 40);
      }

      const updatedItem = await prisma.itemScrum.update({
        where: { id },
        data: updateData,
      });

      return { success: true, item: updatedItem };
    } catch (error) {
      console.error(error);
      return { success: false, error: "Impossible de mettre à jour l'item." };
    }
  });

// --- DELETE ---
export const deleteItemScrum = actionClient
  .schema(deleteItemSchema)
  .action(async ({ parsedInput }) => {
    try {
      const user = await getConnectedUser();
      if (!user) throw new Error("Non autorisé");

      const { id } = parsedInput;

      // 1. Mettre à jour les enfants directs (car onDelete: SetNull dans Prisma)
      // On les transforme en EPIC pour qu'ils restent visibles à la racine
      await prisma.itemScrum.updateMany({
        where: { parentId: id },
        data: { parentId: null, type: "EPIC" },
      });

      // 2. Supprimer l'item
      await prisma.itemScrum.delete({
        where: { id },
      });

      return { success: true };
    } catch (error) {
      console.error(error);
      return { success: false, error: "Impossible de supprimer l'item." };
    }
  });
const bulkCreateSchema = z.object({
  projectId: z.string().min(1),
  items: z.array(z.any()), // On accepte un tableau JSON dynamique
});

export const bulkCreateItems = actionClient
  .schema(bulkCreateSchema)
  .action(async ({ parsedInput }) => {
    try {
      const user = await getConnectedUser();
      if (!user) throw new Error("Non autorisé");

      const { projectId, items } = parsedInput;
      const createdItems: any[] = [];

      // Fonction récursive pour créer les items et leurs enfants
      const createRecursive = async (
        itemsToCreate: any[],
        parentId: string | null = null,
      ) => {
        for (const item of itemsToCreate) {
          const slug = item.name
            .toLowerCase()
            .replace(/\s+/g, "-")
            .slice(0, 40);

          const created = await prisma.itemScrum.create({
            data: {
              name: item.name,
              type: item.type,
              priority: item.priority || "MEDIUM",
              status: item.status || "TODO",
              slug: `${slug}-${Math.random().toString(36).slice(2, 5)}`, // Suffixe pour unicité
              projectId,
              creatorId: user.id,
              parentId,
              presona: [],
            },
          });
          createdItems.push(created);

          // Si l'item a des enfants, on rappelle la fonction
          if (item.children && item.children.length > 0) {
            await createRecursive(item.children, created.id);
          }
        }
      };

      await createRecursive(items);
      return { success: true, items: createdItems };
    } catch (error) {
      console.error(error);
      return { success: false, error: "Impossible d'importer les items." };
    }
  });
